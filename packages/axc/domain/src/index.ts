/**
 * DDD domain layer for agentCourses (axc).
 *
 * This package must remain framework-agnostic: no REST, Hono, Azure Functions,
 * Mongoose, persistence implementations, or composition-root code may be
 * imported here. Architecture fitness tests in
 * `packages/axc-verification/archunit-tests` enforce this boundary.
 *
 * The Healthcheck aggregate is the minimal scaffolded domain concept. Add new
 * bounded-context domain models as siblings of `healthcheck/` — see
 * CellixJs (https://github.com/CellixJs/cellixjs) `packages/<context>/domain` for
 * reference patterns (aggregates, value objects, domain events, seedwork).
 */

export { allCourses } from './courses/course.fixture.ts';
export type {
	Course,
	CourseModality,
	CourseSearchCriteria,
	CourseSortField,
	CourseStatus,
	CreateCourseOptions,
	PaginatedCourses,
} from './courses/course.ts';
export {
	courseModalities,
	courseSortFields,
	courseStatuses,
	createCourse,
	isCourseModality,
	isCourseSortField,
	isCourseStatus,
} from './courses/course.ts';
export type { CourseRepository } from './courses/course-repository.ts';
export { searchCourses } from './courses/course-search.ts';
export type { Clock } from './healthcheck/clock.ts';
export { systemClock } from './healthcheck/clock.ts';
export type { Environment } from './healthcheck/environment.ts';
export { isEnvironment } from './healthcheck/environment.ts';
export type { HealthReport, HealthStatus } from './healthcheck/health-report.ts';
export { createHealthReport } from './healthcheck/health-report.ts';
