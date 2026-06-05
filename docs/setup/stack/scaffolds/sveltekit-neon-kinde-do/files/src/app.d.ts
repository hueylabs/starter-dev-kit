import type { KindeUser } from '@kinde-oss/kinde-auth-sveltekit';

declare global {
  namespace App {
    interface Locals {
      user: KindeUser | null;
      isAuthenticated: boolean;
      /** Opaque correlation ID — logs, Sentry, X-Request-Id header */
      requestId?: string;
    }
  }
}

export {};
