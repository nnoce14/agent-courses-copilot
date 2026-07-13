/**
 * Use-case orchestration layer. Composes domain logic into application
 * services that the REST layer (or any future delivery mechanism) can call.
 *
 * This is the extension point for future use cases: add a sibling module per
 * use case (e.g. `healthcheck/`, `widgets/create-widget.ts`, ...) and export
 * it here.
 */

export type { ValidationErrorDetail } from './courses/search-courses.errors.ts';
export { CourseCatalogQueryValidationError } from './courses/search-courses.errors.ts';

export type { SearchCoursesQuery, SearchCoursesQueryInput } from './courses/search-courses.query.ts';
export { createSearchCoursesQuery } from './courses/search-courses.query.ts';
export type { GetHealthcheckQuery } from './healthcheck/get-healthcheck.query.ts';
export { createGetHealthcheckQuery } from './healthcheck/get-healthcheck.query.ts';
