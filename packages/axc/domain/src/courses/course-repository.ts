import type { CourseSearchCriteria, PaginatedCourses } from './course.ts';

/**
 * Storage-agnostic repository port for courses. Implemented by concrete
 * adapters (e.g. in-memory or Mongoose) and injected by the composition root.
 */
export interface CourseRepository {
	readonly search: (criteria: CourseSearchCriteria) => Promise<PaginatedCourses>;
}
