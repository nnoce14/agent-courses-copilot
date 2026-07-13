import { describe, expect, it } from 'vitest';
import { allCourses } from './course.fixture.ts';
import { searchCourses } from './course-search.ts';

describe('searchCourses', () => {
	it('returns all courses sorted by title with default pagination', () => {
		const result = searchCourses(allCourses, { page: 1, pageSize: 20, sort: 'title' });

		expect(result.totalItems).toBe(allCourses.length);
		expect(result.items).toHaveLength(allCourses.length);
		expect(result.items[0]?.title <= (result.items[1]?.title ?? '')).toBe(true);
	});

	it('matches keyword across title, summary, and tags case-insensitively', () => {
		const result = searchCourses(allCourses, { q: 'SECURITY', page: 1, pageSize: 10, sort: 'title' });

		expect(result.items.length).toBeGreaterThan(0);
		for (const course of result.items) {
			const text = `${course.title} ${course.summary} ${course.tags.join(' ')}`.toLowerCase();
			expect(text).toContain('security');
		}
	});

	it('filters by modality', () => {
		const result = searchCourses(allCourses, { modality: 'online', page: 1, pageSize: 50, sort: 'title' });

		expect(result.items.length).toBeGreaterThan(0);
		expect(result.items.every((c) => c.modality === 'online')).toBe(true);
	});

	it('filters by status', () => {
		const result = searchCourses(allCourses, { status: 'active', page: 1, pageSize: 50, sort: 'title' });

		expect(result.items.length).toBeGreaterThan(0);
		expect(result.items.every((c) => c.status === 'active')).toBe(true);
	});

	it('filters by tag case-insensitively', () => {
		const result = searchCourses(allCourses, { tag: 'AI', page: 1, pageSize: 50, sort: 'title' });

		expect(result.items.length).toBeGreaterThan(0);
		expect(result.items.every((c) => c.tags.map((t) => t.toLowerCase()).includes('ai'))).toBe(true);
	});

	it('combines keyword, modality, and status filters', () => {
		const result = searchCourses(allCourses, {
			q: 'secure',
			modality: 'online',
			status: 'active',
			page: 1,
			pageSize: 50,
			sort: 'title',
		});

		expect(result.items.length).toBeGreaterThan(0);
		for (const course of result.items) {
			expect(course.modality).toBe('online');
			expect(course.status).toBe('active');
			expect(`${course.title} ${course.summary}`.toLowerCase()).toContain('secure');
		}
	});

	it('paginates results', () => {
		const result = searchCourses(allCourses, { page: 1, pageSize: 5, sort: 'title' });

		expect(result.items).toHaveLength(5);
		expect(result.totalPages).toBe(Math.ceil(allCourses.length / 5));
	});

	it('returns an empty page when no matches exist', () => {
		const result = searchCourses(allCourses, {
			q: 'no-such-course-xyz',
			page: 1,
			pageSize: 10,
			sort: 'title',
		});

		expect(result.items).toHaveLength(0);
		expect(result.totalItems).toBe(0);
		expect(result.totalPages).toBe(0);
	});

	it('sorts by createdAt', () => {
		const result = searchCourses(allCourses, { page: 1, pageSize: 50, sort: 'createdAt' });

		for (let i = 1; i < result.items.length; i += 1) {
			expect(result.items[i - 1].createdAt <= result.items[i].createdAt).toBe(true);
		}
	});

	it('sorts by updatedAt', () => {
		const result = searchCourses(allCourses, { page: 1, pageSize: 50, sort: 'updatedAt' });

		for (let i = 1; i < result.items.length; i += 1) {
			expect(result.items[i - 1].updatedAt <= result.items[i].updatedAt).toBe(true);
		}
	});
});
