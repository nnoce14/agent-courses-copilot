export interface ValidationErrorDetail {
	readonly field: string;
	readonly message: string;
}

export class CourseCatalogQueryValidationError extends Error {
	public readonly code = 'INVALID_QUERY_PARAMETER';
	public readonly details: readonly ValidationErrorDetail[];

	public constructor(details: readonly ValidationErrorDetail[]) {
		super('One or more query parameters are invalid.');
		this.details = details;
	}
}
