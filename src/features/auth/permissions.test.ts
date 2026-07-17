import { canOperatePosDevice } from './permissions';
import { describe, expect, it } from '@jest/globals';

const membership = {
  vendor_id: 'vendor-one',
  vendor_name: 'Vendor One',
  default_branch_id: null,
  roles: ['cashier'],
  permissions: ['vendor.view', 'pos.sell'],
};

describe('canOperatePosDevice', () => {
  it('allows an operator only for the matching vendor with pos.sell', () => {
    expect(canOperatePosDevice({ platform_permissions: [], vendor_memberships: [membership] }, 'vendor-one')).toBe(true);
  });

  it('rejects cross-tenant and non-selling memberships', () => {
    expect(canOperatePosDevice({ platform_permissions: [], vendor_memberships: [membership] }, 'vendor-two')).toBe(false);
    expect(canOperatePosDevice({ platform_permissions: [], vendor_memberships: [{ ...membership, permissions: ['vendor.view'] }] }, 'vendor-one')).toBe(false);
  });
});
