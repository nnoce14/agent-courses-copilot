import type { CourseRepository, CourseSearchCriteria, PaginatedCourses } from '@axc/domain';
import { allCourses, searchCourses } from '@axc/domain';

/**
 * In-memory fixture implementation of CourseRepository.
 *
 * Seeds itself from the domain fixture set so the API is testable and
 * runnable without an external MongoDB instance. The domain's pure
 * `searchCourses` function performs filtering, sorting, and pagination.
 */
export function createInMemoryCourseRepository(): CourseRepository {
	const courses = [...allCourses];

	return {
		async search(criteria: CourseSearchCriteria): Promise<PaginatedCourses> {
			return searchCourses(courses, criteria);
		},
	};
}
