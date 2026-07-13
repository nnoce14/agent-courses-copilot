import type { Course, CourseRepository, PaginatedCourses } from '@axc/domain';
import { describe, expect, it } from 'vitest';
import { CourseCatalogQueryValidationError } from './search-courses.errors.ts';
import { createSearchCoursesQuery } from './search-courses.query.ts';

const stubRepository = (items: Course[]): CourseRepository => ({
	async search(): Promise<PaginatedCourses> {
		return {
			items,
			page: 1,
			pageSize: 10,
			totalItems: items.length,
			totalPages: 1,
		};
	},
});

describe('createSearchCoursesQuery', () => {
	it('returns the repository result for valid input', async () => {
		const course: Course = {
			id: 'course-001',
			title: 'Test Course',
			summary: 'A test course.',
			modality: 'online',
			status: 'active',
			tags: ['test'],
			createdAt: '2026-01-01T00:00:00.000Z',
			updatedAt: '2026-01-01T00:00:00.000Z',
		};
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([course]) });

		const result = await query({});

		expect(result.items).toHaveLength(1);
		expect(result.items[0]).toBe(course);
	});

	it('defaults page, pageSize, and sort', async () => {
		let captured: { page: number; pageSize: number; sort: string } | undefined;
		const query = createSearchCoursesQuery({
			courseRepository: {
				async search(criteria) {
					captured = { page: criteria.page, pageSize: criteria.pageSize, sort: criteria.sort };
					return { items: [], page: 1, pageSize: 10, totalItems: 0, totalPages: 0 };
				},
			},
		});

		await query({});

		expect(captured).toStrictEqual({ page: 1, pageSize: 10, sort: 'title' });
	});

	it('maps valid enum values to repository criteria', async () => {
		let captured: { modality?: string; status?: string } | undefined;
		const query = createSearchCoursesQuery({
			courseRepository: {
				async search(criteria) {
					captured = { modality: criteria.modality, status: criteria.status };
					return { items: [], page: 1, pageSize: 10, totalItems: 0, totalPages: 0 };
				},
			},
		});

		await query({ modality: 'hybrid', status: 'draft' });

		expect(captured).toStrictEqual({ modality: 'hybrid', status: 'draft' });
	});

	it('throws validation error for invalid modality', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		await expect(query({ modality: 'telepathy' })).rejects.toBeInstanceOf(CourseCatalogQueryValidationError);
	});

	it('throws validation error for invalid status', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		await expect(query({ status: 'pending' })).rejects.toBeInstanceOf(CourseCatalogQueryValidationError);
	});

	it('throws validation error for invalid sort', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		await expect(query({ sort: 'popularity' })).rejects.toBeInstanceOf(CourseCatalogQueryValidationError);
	});

	it('throws validation error for invalid page', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		await expect(query({ page: '0' })).rejects.toBeInstanceOf(CourseCatalogQueryValidationError);
	});

	it('throws validation error for pageSize above maximum', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		await expect(query({ pageSize: '100' })).rejects.toBeInstanceOf(CourseCatalogQueryValidationError);
	});

	it('throws validation error for non-numeric pageSize', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		await expect(query({ pageSize: 'big' })).rejects.toBeInstanceOf(CourseCatalogQueryValidationError);
	});

	it('returns multiple validation details at once', async () => {
		const query = createSearchCoursesQuery({ courseRepository: stubRepository([]) });

		try {
			await query({ page: '-1', pageSize: '100', modality: 'unknown' });
			expect.fail('expected validation error');
		} catch (error) {
			expect(error).toBeInstanceOf(CourseCatalogQueryValidationError);
			const validationError = error as CourseCatalogQueryValidationError;
			const fields = validationError.details.map((d) => d.field);
			expect(fields).toContain('page');
			expect(fields).toContain('pageSize');
			expect(fields).toContain('modality');
		}
	});
});
