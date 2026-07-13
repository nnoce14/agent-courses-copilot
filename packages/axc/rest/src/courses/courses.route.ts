import { CourseCatalogQueryValidationError, type SearchCoursesQuery, type SearchCoursesQueryInput } from '@axc/application-services';
import type { Hono } from 'hono';

export function registerCoursesRoute(app: Hono, searchCourses: SearchCoursesQuery): void {
	app.get('/api/courses', async (c) => {
		const query = c.req.query() as SearchCoursesQueryInput;

		try {
			const result = await searchCourses({
				q: query.q,
				modality: query.modality,
				status: query.status,
				tag: query.tag,
				page: query.page,
				pageSize: query.pageSize,
				sort: query.sort,
			});
			return c.json(result, 200);
		} catch (error) {
			if (error instanceof CourseCatalogQueryValidationError) {
				return c.json(
					{
						error: {
							code: error.code,
							message: error.message,
							details: error.details,
						},
					},
					400,
				);
			}
			throw error;
		}
	});
}
