import { describe, expect, it } from 'vitest';
import { ExternalServiceError, NotFoundError, ServiceError } from '$lib/server/errors';

describe('server errors', () => {
  it('NotFoundError exposes NOT_FOUND code', () => {
    const err = new NotFoundError('User', 'abc');
    expect(err).toBeInstanceOf(ServiceError);
    expect(err.code).toBe('NOT_FOUND');
    expect(err.message).toContain('User');
  });

  it('ExternalServiceError wraps upstream failures', () => {
    const cause = new Error('timeout');
    const err = new ExternalServiceError('Stripe', cause);
    expect(err.code).toBe('EXTERNAL_SERVICE_ERROR');
    expect(err.cause).toBe(cause);
  });
});
