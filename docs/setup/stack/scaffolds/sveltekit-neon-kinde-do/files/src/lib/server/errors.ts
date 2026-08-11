export class ServiceError extends Error {
	readonly code: string;
	override cause?: unknown;

	constructor(code: string, message: string, cause?: unknown) {
		super(message);
		this.name = 'ServiceError';
		this.code = code;
		if (cause !== undefined) {
			this.cause = cause;
		}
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
