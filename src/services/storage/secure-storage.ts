import type { OperationResponse } from '@/api/generated/contract';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export type TokenPair = OperationResponse<'POST /v1/auth/login'>['data']['tokens'];
export type ActivatedDevice = OperationResponse<'POST /v1/pos/devices/activate'>['data'];
export type SessionUser = OperationResponse<'POST /v1/auth/login'>['data']['user'];

const keys = {
  installationId: 'cartfrican.installation_id',
  device: 'cartfrican.pos_device',
  tokens: 'cartfrican.auth_tokens',
  user: 'cartfrican.session_user',
} as const;
const webMemory = new Map<string, string>();

async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === 'web') return webMemory.get(key) ?? null;
  return SecureStore.getItemAsync(key);
}

async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') { webMemory.set(key, value); return; }
  await SecureStore.setItemAsync(key, value, { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY });
}

async function deleteItem(key: string): Promise<void> {
  if (Platform.OS === 'web') { webMemory.delete(key); return; }
  await SecureStore.deleteItemAsync(key);
}

export async function installationId(): Promise<string> {
  const existing = await getItem(keys.installationId);
  if (existing) return existing;
  const created = Crypto.randomUUID();
  await setItem(keys.installationId, created);
  return created;
}

export async function loadDevice(): Promise<ActivatedDevice | null> {
  const value = await getItem(keys.device);
  return value ? JSON.parse(value) as ActivatedDevice : null;
}
export async function saveDevice(device: ActivatedDevice): Promise<void> {
  await setItem(keys.device, JSON.stringify(device));
}
export async function loadTokens(): Promise<TokenPair | null> {
  const value = await getItem(keys.tokens);
  return value ? JSON.parse(value) as TokenPair : null;
}
export async function saveTokens(tokens: TokenPair): Promise<void> {
  await setItem(keys.tokens, JSON.stringify(tokens));
}
export async function loadUser(): Promise<SessionUser | null> {
  const value = await getItem(keys.user);
  return value ? JSON.parse(value) as SessionUser : null;
}
export async function saveUser(user: SessionUser): Promise<void> {
  await setItem(keys.user, JSON.stringify(user));
}
export async function clearSession(): Promise<void> {
  await Promise.all([deleteItem(keys.tokens), deleteItem(keys.user)]);
}
