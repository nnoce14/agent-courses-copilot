export type CourseModality = 'online' | 'in-person' | 'hybrid';

export const courseModalities: readonly CourseModality[] = ['online', 'in-person', 'hybrid'] as const;

export function isCourseModality(value: unknown): value is CourseModality {
	return typeof value === 'string' && (courseModalities as readonly string[]).includes(value);
}

export type CourseStatus = 'draft' | 'active' | 'retired';

export const courseStatuses: readonly CourseStatus[] = ['draft', 'active', 'retired'] as const;

export function isCourseStatus(value: unknown): value is CourseStatus {
	return typeof value === 'string' && (courseStatuses as readonly string[]).includes(value);
}

export type CourseSortField = 'title' | 'createdAt' | 'updatedAt';

export const courseSortFields: readonly CourseSortField[] = ['title', 'createdAt', 'updatedAt'] as const;

export function isCourseSortField(value: unknown): value is CourseSortField {
	return typeof value === 'string' && (courseSortFields as readonly string[]).includes(value);
}

export interface Course {
	readonly id: string;
	readonly title: string;
	readonly summary: string;
	readonly modality: CourseModality;
	readonly status: CourseStatus;
	readonly tags: readonly string[];
	readonly createdAt: string;
	readonly updatedAt: string;
}

export interface CreateCourseOptions {
	readonly id: string;
	readonly title: string;
	readonly summary: string;
	readonly modality: CourseModality;
	readonly status: CourseStatus;
	readonly tags: readonly string[];
	readonly createdAt: string;
	readonly updatedAt: string;
}

export function createCourse(options: CreateCourseOptions): Course {
	return { ...options };
}

export interface CourseSearchCriteria {
	readonly q?: string | undefined;
	readonly modality?: CourseModality | undefined;
	readonly status?: CourseStatus | undefined;
	readonly tag?: string | undefined;
	readonly page: number;
	readonly pageSize: number;
	readonly sort: CourseSortField;
}

export interface PaginatedCourses {
	readonly items: readonly Course[];
	readonly page: number;
	readonly pageSize: number;
	readonly totalItems: number;
	readonly totalPages: number;
}
