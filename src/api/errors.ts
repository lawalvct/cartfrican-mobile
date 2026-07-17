export type ApiErrorEnvelope = { error?: { code?: string; message?: string; details?: unknown; request_id?: string } };

export class MobileApiError extends Error {
  constructor(public readonly status: number, public readonly code: string, message: string, public readonly payload: unknown) {
    super(message);
  }
}

export function friendlyError(error: unknown): string {
  if (error instanceof MobileApiError) return error.message;
  return 'We could not complete that request. Check your connection and try again.';
}
