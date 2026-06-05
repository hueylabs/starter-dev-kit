export class ServiceError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = 'ServiceError';
  }
}

export class NotFoundError extends ServiceError {
  constructor(resource: string, id: string) {
    super('NOT_FOUND', `${resource} ${id} not found`);
  }
}

export class ForbiddenError extends ServiceError {
  constructor(message = 'Forbidden') {
    super('FORBIDDEN', message);
  }
}

export class ValidationError extends ServiceError {
  constructor(message: string) {
    super('VALIDATION_ERROR', message);
  }
}

export class ExternalServiceError extends ServiceError {
  constructor(service: string, cause?: unknown) {
    super('EXTERNAL_SERVICE_ERROR', `${service} request failed`, cause);
  }
}
