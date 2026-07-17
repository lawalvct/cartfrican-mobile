// Generated from ../cartfrican-api/openapi/openapi.json. Do not edit by hand.

export interface Schemas {
  "ActivatePosDeviceRequest": {
    "activation_code": string;
    "installation_id": string;
    "platform": "android" | "ios";
    "manufacturer"?: string | null;
    "model"?: string | null;
    "os_version"?: string | null;
    "app_version": string;
    "metadata"?: Array<string> | null;
  };
  "BranchResource": {
    "id": string;
    "vendor_id": string;
    "name": string;
    "code": string;
    "slug": string;
    "branch_type": string;
    "email": string;
    "phone": string;
    "address": string;
    "timezone": string;
    "currency": string;
    "is_head_office": string;
    "status": string;
    "operating_hours": string;
    "stock_locations"?: Array<Schemas["StockLocationResource"]>;
  };
  "CreateBranchRequest": {
    "name": string;
    "code": string;
    "branch_type": "store" | "warehouse" | "office";
    "email"?: string | null;
    "phone"?: string | null;
    "address": {
      "line1": string;
      "line2"?: string | null;
      "city": string;
      "state": string;
      "country_code": string;
      "postal_code"?: string | null;
    };
    "timezone": string;
    "currency": string;
    "operating_hours"?: Array<string> | null;
  };
  "CreatePosRegisterRequest": {
    "branch_id": string;
    "name": string;
    "code": string;
  };
  "CreateStockLocationRequest": {
    "name": string;
    "code": string;
    "location_type": "store" | "warehouse" | "backroom" | "returns";
    "is_default"?: boolean;
  };
  "InviteVendorMemberRequest": {
    "email": string;
    "role": string;
    "job_title"?: string | null;
    "default_branch_id"?: string | null;
  };
  "IssueDeviceActivationRequest": {
    "branch_id": string;
    "pos_register_id": string;
    "device_name": string;
  };
  "LoginRequest": {
    "email": string;
    "password": string;
  };
  "LogoutRequest": {
    "refresh_token"?: string | null;
  };
  "PlanResource": {
    "id": string;
    "code": string;
    "name": string;
    "description": string;
    "billing_model": string;
    "monthly_price": string;
    "annual_price": string;
    "currency": string;
    "commission_rate": string;
    "features"?: string;
  };
  "PosDeviceResource": {
    "id": string;
    "vendor_id": string;
    "branch"?: {
      "id": string;
      "name": string;
      "code": string;
    };
    "register"?: {
      "id": string;
      "name": string;
      "code": string;
    };
    "device_name": string;
    "platform": string;
    "manufacturer": string;
    "model": string;
    "os_version": string;
    "app_version": string;
    "installation_id": string;
    "status": string;
    "last_seen_at": string | null;
    "activated_at": string | null;
    "revoked_at": string | null;
  };
  "PosRegisterResource": {
    "id": string;
    "vendor_id": string;
    "branch"?: {
      "id": string;
      "name": string;
      "code": string;
    };
    "name": string;
    "code": string;
    "status": string;
  };
  "RefreshTokenRequest": {
    "refresh_token": string;
  };
  "RegisterRequest": {
    "first_name": string;
    "last_name": string;
    "email": string;
    "password": string;
  };
  "ReviewVendorApplicationRequest": {
    "decision": "approved" | "rejected";
    "rejection_reason"?: string | null;
  };
  "StockLocationResource": {
    "id": string;
    "vendor_id": string;
    "branch_id": string;
    "name": string;
    "code": string;
    "location_type": string;
    "is_default": string;
    "status": string;
  };
  "StoreVendorApplicationRequest": {
    "selected_plan_id": string;
    "business_name": string;
    "business_category_id"?: string | null;
    "business_email"?: string | null;
    "business_phone"?: string | null;
    "business_type": "sole_proprietor" | "partnership" | "limited_company" | "cooperative" | "other";
    "registration_number"?: string | null;
    "tax_identifier"?: string | null;
    "address": {
      "line1": string;
      "line2"?: string | null;
      "city": string;
      "state": string;
      "country_code": string;
      "postal_code"?: string | null;
      "timezone"?: string | null;
    };
  };
  "SubmitSyncBatchRequest": {
    "client_batch_id": string;
    "started_at"?: string | null;
    "operations": Array<{
      "operation_id": string;
      "local_sequence": number;
      "entity_type": "proof_sale";
      "entity_id": string;
      "operation_type": "create";
      "base_version"?: number | null;
      "occurred_at": string;
      "payload": {
        "local_sale_number": string;
        "currency": string;
      };
    }>;
  };
  "SyncBatchResource": {
    "data": {
      "batch_id": string;
      "client_batch_id": string;
      "device_id": string;
      "status": string;
      "acknowledgements": string;
      "server_cursor": string;
      "server_received_at": string | null;
      "completed_at": string | null;
    };
    "meta": {
      "proof": boolean;
      "operation_count": string;
    };
  };
  "UserResource": {
    "id": string;
    "email": string | null;
    "phone_e164": string | null;
    "status": string;
    "preferred_locale": string;
    "email_verified_at": string | null;
    "last_login_at": string | null;
    "profile": {
      "first_name": string | null;
      "last_name": string | null;
      "display_name": string | null;
    };
    "created_at": string | null;
  };
  "VendorApplicationResource": {
    "id": string;
    "applicant_user_id": string;
    "business_name": string;
    "business_category_id": string;
    "business_email": string;
    "business_phone": string;
    "business_type": string;
    "registration_number": string;
    "tax_identifier": string;
    "address": string;
    "status": string;
    "selected_plan"?: Schemas["PlanResource"];
    "vendor_id"?: string | null;
    "submitted_at": string | null;
    "reviewed_at": string | null;
    "reviewed_by": string;
    "rejection_reason": string;
  };
  "VendorMembershipResource": {
    "id": string;
    "vendor"?: {
      "id": string;
      "display_name": string;
      "slug": string;
    };
    "user"?: {
      "id": string;
      "email": string;
      "display_name": string | null;
    };
    "status": string;
    "job_title": string;
    "roles"?: string;
    "default_branch"?: {
      "id": string;
      "name": string;
      "code": string;
    } | {
      "id": string;
      "name": string;
      "code": string;
    };
    "invited_at": string | null;
    "accepted_at": string | null;
  };
  "VendorResource": {
    "id": string;
    "display_name": string;
    "legal_name": string;
    "slug": string;
    "status": string;
    "default_currency": string;
    "timezone": string;
    "branches"?: string;
    "subscription"?: {
      "id": string;
      "status": string;
      "billing_interval": string;
      "plan": Schemas["PlanResource"];
    } | {
      "id": string;
      "status": string;
      "billing_interval": string;
      "plan": Schemas["PlanResource"];
    };
    "approved_at": string | null;
  };
}

export interface Operations {
  "POST /v1/vendor-memberships/{vendorMembership}/accept": { request: never; response: {
    "data": Schemas["VendorMembershipResource"];
  } };
  "POST /v1/pos/devices/activate": { request: Schemas["ActivatePosDeviceRequest"]; response: {
    "data": Schemas["PosDeviceResource"];
  } };
  "GET /v1/vendors/{vendor}/branches": { request: never; response: {
    "data": Array<Schemas["BranchResource"]>;
  } };
  "POST /v1/vendors/{vendor}/branches": { request: Schemas["CreateBranchRequest"]; response: {
    "data": Schemas["BranchResource"];
  } };
  "GET /v1/vendors/{vendor}/pos-registers": { request: never; response: {
    "data": Array<Schemas["PosRegisterResource"]>;
  } };
  "POST /v1/vendors/{vendor}/pos-registers": { request: Schemas["CreatePosRegisterRequest"]; response: {
    "data": Schemas["PosRegisterResource"];
  } };
  "POST /v1/vendors/{vendor}/branches/{branch}/stock-locations": { request: Schemas["CreateStockLocationRequest"]; response: {
    "data": Schemas["StockLocationResource"];
  } };
  "GET /v1/health": { request: never; response: string };
  "GET /v1/vendors/{vendor}/memberships": { request: never; response: {
    "data": Array<Schemas["VendorMembershipResource"]>;
  } };
  "POST /v1/vendors/{vendor}/memberships": { request: Schemas["InviteVendorMemberRequest"]; response: {
    "data": Schemas["VendorMembershipResource"];
  } };
  "POST /v1/vendors/{vendor}/pos-devices/activations": { request: Schemas["IssueDeviceActivationRequest"]; response: {
    "data": {
      "device": Array<unknown>;
      "activation": {
        "code": string;
        "expires_at": string;
      };
    };
  } };
  "GET /v1/vendor-applications": { request: never; response: {
    "data": Array<Schemas["VendorApplicationResource"]>;
  } };
  "POST /v1/vendor-applications": { request: Schemas["StoreVendorApplicationRequest"]; response: {
    "data": Schemas["VendorApplicationResource"];
  } };
  "GET /v1/vendor-invitations": { request: never; response: {
    "data": Array<Schemas["VendorMembershipResource"]>;
  } };
  "GET /v1/plans": { request: never; response: {
    "data": Array<Schemas["PlanResource"]>;
  } };
  "GET /v1/vendors/{vendor}/pos-devices": { request: never; response: {
    "data": Array<Schemas["PosDeviceResource"]>;
  } };
  "GET /v1/admin/vendor-applications": { request: never; response: {
    "data": Array<Schemas["VendorApplicationResource"]>;
    "links": {
      "first": string | null;
      "last": string | null;
      "prev": string | null;
      "next": string | null;
    };
    "meta": {
      "path": string | null;
      "per_page": number;
      "next_cursor": string | null;
      "prev_cursor": string | null;
    };
  } };
  "GET /v1/vendors": { request: never; response: {
    "data": Array<Schemas["VendorResource"]>;
  } };
  "POST /v1/auth/login": { request: Schemas["LoginRequest"]; response: {
    "data": {
      "user": Schemas["UserResource"];
      "tokens": {
        "token_type": string;
        "access_token": string;
        "access_token_expires_at": string;
        "refresh_token": string;
        "refresh_token_expires_at": string;
      };
    };
  } };
  "POST /v1/auth/logout": { request: Schemas["LogoutRequest"]; response: {
    "data": {
      "message": string;
    };
  } };
  "GET /v1/me": { request: never; response: {
    "data": {
      "id": string;
      "email": string | null;
      "phone_e164": string | null;
      "status": string;
      "preferred_locale": string;
      "email_verified_at": string | null;
      "last_login_at": string | null;
      "profile": {
        "first_name": string | null;
        "last_name": string | null;
        "display_name": string | null;
      };
      "created_at": string | null;
    };
    "meta": {
      "authorization": {
        "platform_permissions": Array<string>;
        "vendor_memberships": Array<{
          "vendor_id": string;
          "vendor_name": string;
          "default_branch_id": string | null;
          "roles": Array<string>;
          "permissions": Array<string>;
        }>;
      };
    };
  } };
  "POST /v1/auth/refresh": { request: Schemas["RefreshTokenRequest"]; response: {
    "data": {
      "tokens": {
        "token_type": string;
        "access_token": string;
        "access_token_expires_at": string;
        "refresh_token": string;
        "refresh_token_expires_at": string;
      };
    };
  } };
  "POST /v1/auth/register": { request: Schemas["RegisterRequest"]; response: {
    "data": {
      "user": Schemas["UserResource"];
      "tokens": {
        "token_type": string;
        "access_token": string;
        "access_token_expires_at": string;
        "refresh_token": string;
        "refresh_token_expires_at": string;
      };
    };
  } };
  "PATCH /v1/admin/vendor-applications/{vendorApplication}/review": { request: Schemas["ReviewVendorApplicationRequest"]; response: {
    "data": Schemas["VendorApplicationResource"];
  } };
  "POST /v1/vendors/{vendor}/pos-devices/{posDevice}/revoke": { request: never; response: {
    "data": Schemas["PosDeviceResource"];
  } };
  "GET /v1/vendors/{vendor}": { request: never; response: {
    "data": Schemas["VendorResource"];
  } };
  "POST /v1/sync/batches": { request: Schemas["SubmitSyncBatchRequest"]; response: {
    "data": {
      "batch_id": string;
      "client_batch_id": string;
      "device_id": string;
      "status": string;
      "acknowledgements": Array<{
        "operation_id": string;
        "entity_id": string;
        "local_sequence": number;
        "status": string;
        "server_operation_id"?: string;
        "error_code"?: string;
        "error_message"?: string;
        "warnings": Array<string>;
      }>;
      "server_cursor": string;
      "server_received_at": string;
      "completed_at": string;
    };
    "meta": {
      "proof": boolean;
      "operation_count": number;
    };
  } };
}

export type OperationKey = keyof Operations;
export type OperationRequest<K extends OperationKey> = Operations[K]["request"];
export type OperationResponse<K extends OperationKey> = Operations[K]["response"];
