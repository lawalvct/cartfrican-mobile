import Constants from 'expo-constants';
import type { OperationKey, OperationRequest, OperationResponse } from './generated/contract';
import { MobileApiError, type ApiErrorEnvelope } from './errors';

type ApiOptions<K extends OperationKey> = {
  accessToken?: string;
  body?: OperationRequest<K>;
  deviceId?: string;
};

export async function apiRequest<K extends OperationKey>(operation: K, options: ApiOptions<K> = {}): Promise<OperationResponse<K>> {
  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://10.0.2.2:8000/api/v1';
  const [method, contractPath] = operation.split(' ', 2);
  const response = await fetch(`${baseUrl.replace(/\/$/, '')}${contractPath.replace(/^\/v1/, '')}`, {
    method,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Client-Type': 'pos',
      'X-Client-Version': Constants.expoConfig?.version ?? '1.0.0',
      ...(options.deviceId ? { 'X-Device-ID': options.deviceId } : {}),
      ...(options.accessToken ? { Authorization: `Bearer ${options.accessToken}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const payload = (await response.json().catch(() => ({}))) as unknown;
  if (!response.ok) {
    const envelope = payload as ApiErrorEnvelope;
    throw new MobileApiError(response.status, envelope.error?.code ?? 'API_REQUEST_FAILED', envelope.error?.message ?? 'The request could not be completed.', payload);
  }
  return payload as OperationResponse<K>;
}
