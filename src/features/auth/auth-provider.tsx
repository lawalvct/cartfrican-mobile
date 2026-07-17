import { apiRequest } from '@/api/client';
import { MobileApiError } from '@/api/errors';
import type { OperationRequest } from '@/api/generated/contract';
import {
  clearSession,
  installationId,
  loadDevice,
  loadTokens,
  loadUser,
  saveDevice,
  saveTokens,
  saveUser,
  type ActivatedDevice,
  type SessionUser,
  type TokenPair,
} from '@/services/storage/secure-storage';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { canOperatePosDevice } from './permissions';

type AuthContextValue = {
  hydrating: boolean;
  device: ActivatedDevice | null;
  tokens: TokenPair | null;
  user: SessionUser | null;
  activate: (code: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [hydrating, setHydrating] = useState(true);
  const [device, setDevice] = useState<ActivatedDevice | null>(null);
  const [tokens, setTokens] = useState<TokenPair | null>(null);
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([loadDevice(), loadTokens(), loadUser()])
      .then(async ([storedDevice, initialTokens, initialUser]) => {
        let storedTokens = initialTokens;
        let storedUser = initialUser;
        if (storedDevice && storedTokens && new Date(storedTokens.access_token_expires_at).getTime() <= Date.now() + 60_000) {
          try {
            const refreshed = await apiRequest('POST /v1/auth/refresh', {
              deviceId: storedDevice.id,
              body: { refresh_token: storedTokens.refresh_token },
            });
            storedTokens = refreshed.data.tokens;
            await saveTokens(storedTokens);
          } catch (error) {
            if (error instanceof MobileApiError && error.status === 401) {
              await clearSession();
              storedTokens = null;
              storedUser = null;
            }
          }
        }
        if (!active) return;
        setDevice(storedDevice); setTokens(storedTokens); setUser(storedUser);
      })
      .finally(() => { if (active) setHydrating(false); });
    return () => { active = false; };
  }, []);

  const activate = useCallback(async (code: string) => {
    const installId = await installationId();
    const response = await apiRequest('POST /v1/pos/devices/activate', {
      body: {
        activation_code: code,
        installation_id: installId,
        platform: Platform.OS === 'ios' ? 'ios' : 'android',
        manufacturer: Device.manufacturer,
        model: Device.modelName,
        os_version: Device.osVersion,
        app_version: Constants.expoConfig?.version ?? '1.0.0',
      },
    });
    await saveDevice(response.data);
    setDevice(response.data);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    if (!device) throw new Error('Activate this device before signing in.');
    const body: OperationRequest<'POST /v1/auth/login'> = { email, password };
    const response = await apiRequest('POST /v1/auth/login', { body, deviceId: device.id });
    const account = await apiRequest('GET /v1/me', {
      accessToken: response.data.tokens.access_token,
      deviceId: device.id,
    });
    const authorized = canOperatePosDevice(account.meta.authorization, device.vendor_id);
    if (!authorized) {
      try {
        await apiRequest('POST /v1/auth/logout', {
          accessToken: response.data.tokens.access_token,
          deviceId: device.id,
          body: { refresh_token: response.data.tokens.refresh_token },
        });
      } catch {
        // The sync API remains the backend authorization boundary even if cleanup fails.
      }
      throw new MobileApiError(403, 'POS_OPERATOR_FORBIDDEN', 'Your account is not authorized to sell for this device vendor.', {});
    }
    await Promise.all([saveTokens(response.data.tokens), saveUser(response.data.user)]);
    setTokens(response.data.tokens); setUser(response.data.user);
  }, [device]);

  const signOut = useCallback(async () => {
    if (tokens && device) {
      try {
        await apiRequest('POST /v1/auth/logout', {
          accessToken: tokens.access_token,
          deviceId: device.id,
          body: { refresh_token: tokens.refresh_token },
        });
      } catch {
        // Local token removal is still required when the network/session is unavailable.
      }
    }
    await clearSession(); setTokens(null); setUser(null);
  }, [device, tokens]);

  const value = useMemo(() => ({ hydrating, device, tokens, user, activate, login, signOut }), [hydrating, device, tokens, user, activate, login, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
