import type { Course, CourseSearchCriteria, CourseSortField, PaginatedCourses } from './course.ts';

function normalize(value: string): string {
	return value.toLowerCase().trim();
}

function matchesKeyword(course: Course, q: string | undefined): boolean {
	if (q === undefined || q === '') {
		return true;
	}
	const needle = normalize(q);
	return normalize(course.title).includes(needle) || normalize(course.summary).includes(needle) || course.tags.some((tag) => normalize(tag).includes(needle));
}

function matchesTag(course: Course, tag: string | undefined): boolean {
	if (tag === undefined || tag === '') {
		return true;
	}
	const needle = normalize(tag);
	return course.tags.some((t) => normalize(t) === needle);
}

function compareBy(field: CourseSortField, a: Course, b: Course): number {
	if (field === 'title') {
		return a.title.localeCompare(b.title);
	}
	return a[field].localeCompare(b[field]);
}

export function searchCourses(courses: readonly Course[], criteria: CourseSearchCriteria): PaginatedCourses {
	const filtered = courses.filter((course) => {
		if (criteria.modality !== undefined && course.modality !== criteria.modality) {
			return false;
		}
		if (criteria.status !== undefined && course.status !== criteria.status) {
			return false;
		}
		if (!matchesTag(course, criteria.tag)) {
			return false;
		}
		return matchesKeyword(course, criteria.q);
	});

	const sorted = [...filtered].sort((a, b) => compareBy(criteria.sort, a, b));

	const totalItems = sorted.length;
	const totalPages = Math.ceil(totalItems / criteria.pageSize);
	const startIndex = (criteria.page - 1) * criteria.pageSize;
	const items = sorted.slice(startIndex, startIndex + criteria.pageSize);

	return {
		items,
		page: criteria.page,
		pageSize: criteria.pageSize,
		totalItems,
		totalPages,
	};
}
