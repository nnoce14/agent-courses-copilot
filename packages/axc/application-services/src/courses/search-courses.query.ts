import type { CourseRepository, CourseSearchCriteria, PaginatedCourses } from '@axc/domain';
import { courseModalities, courseSortFields, courseStatuses, isCourseModality, isCourseSortField, isCourseStatus } from '@axc/domain';
import { CourseCatalogQueryValidationError, type ValidationErrorDetail } from './search-courses.errors.ts';

export interface SearchCoursesQueryInput {
	readonly q?: string | undefined;
	readonly modality?: string | undefined;
	readonly status?: string | undefined;
	readonly tag?: string | undefined;
	readonly page?: string | undefined;
	readonly pageSize?: string | undefined;
	readonly sort?: string | undefined;
}

export type SearchCoursesQuery = (input: SearchCoursesQueryInput) => Promise<PaginatedCourses>;

export interface CreateSearchCoursesQueryDependencies {
	readonly courseRepository: CourseRepository;
}

function optionalString(value: string | undefined): string | undefined {
	if (value === undefined) {
		return undefined;
	}
	const trimmed = value.trim();
	return trimmed === '' ? undefined : trimmed;
}

function parsePositiveInteger(value: string | undefined, field: 'page' | 'pageSize', max?: number): number | ValidationErrorDetail {
	const raw = optionalString(value);
	if (raw === undefined) {
		return field === 'page' ? 1 : 10;
	}

	const parsed = Number(raw);
	if (!Number.isInteger(parsed) || parsed < 1 || (max !== undefined && parsed > max)) {
		const message = field === 'pageSize' ? 'pageSize must be an integer between 1 and 50.' : 'page must be a positive integer.';
		return { field, message };
	}

	return parsed;
}

function parseCriteria(input: SearchCoursesQueryInput): CourseSearchCriteria {
	const details: ValidationErrorDetail[] = [];

	const q = optionalString(input.q);
	const tag = optionalString(input.tag);

	const modalityRaw = optionalString(input.modality);
	let modality: CourseSearchCriteria['modality'];
	if (modalityRaw === undefined) {
		modality = undefined;
	} else if (isCourseModality(modalityRaw)) {
		modality = modalityRaw;
	} else {
		details.push({
			field: 'modality',
			message: `modality must be one of: ${courseModalities.join(', ')}.`,
		});
	}

	const statusRaw = optionalString(input.status);
	let status: CourseSearchCriteria['status'];
	if (statusRaw === undefined) {
		status = undefined;
	} else if (isCourseStatus(statusRaw)) {
		status = statusRaw;
	} else {
		details.push({
			field: 'status',
			message: `status must be one of: ${courseStatuses.join(', ')}.`,
		});
	}

	const sortRaw = optionalString(input.sort) ?? 'title';
	let sort: CourseSearchCriteria['sort'] = 'title';
	if (!isCourseSortField(sortRaw)) {
		details.push({
			field: 'sort',
			message: `sort must be one of: ${courseSortFields.join(', ')}.`,
		});
	} else {
		sort = sortRaw;
	}

	const pageResult = parsePositiveInteger(input.page, 'page');
	const pageSizeResult = parsePositiveInteger(input.pageSize, 'pageSize', 50);

	if (typeof pageResult !== 'number') {
		details.push(pageResult);
	}
	if (typeof pageSizeResult !== 'number') {
		details.push(pageSizeResult);
	}

	if (details.length > 0) {
		throw new CourseCatalogQueryValidationError(details);
	}

	return {
		q,
		modality,
		status,
		tag,
		page: pageResult as number,
		pageSize: pageSizeResult as number,
		sort,
	};
}

export function createSearchCoursesQuery(dependencies: CreateSearchCoursesQueryDependencies): SearchCoursesQuery {
	return async function searchCoursesQuery(input: SearchCoursesQueryInput): Promise<PaginatedCourses> {
		const criteria = parseCriteria(input);
		return dependencies.courseRepository.search(criteria);
	};
}
