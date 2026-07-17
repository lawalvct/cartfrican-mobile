import type { OperationResponse } from '@/api/generated/contract';

type Authorization = OperationResponse<'GET /v1/me'>['meta']['authorization'];

export function canOperatePosDevice(authorization: Authorization, vendorId: string): boolean {
  return authorization.vendor_memberships.some((membership) =>
    membership.vendor_id === vendorId && membership.permissions.includes('pos.sell'),
  );
}
