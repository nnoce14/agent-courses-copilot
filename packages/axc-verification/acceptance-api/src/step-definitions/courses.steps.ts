import assert from 'node:assert/strict';
import { Then, When } from '@cucumber/cucumber';
import { Ensure, equals, isGreaterThan, isLessThan } from '@serenity-js/assertions';
import { actorCalled } from '@serenity-js/core';
import { CallAnApi, GetRequest, LastResponse, Send } from '@serenity-js/rest';
import { currentBaseUrl } from '../support/hooks.ts';

When('{word} requests the course catalog with no filters', async (actorName: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to('/api/courses')));
});

When('{word} searches courses with keyword {string}', async (actorName: string, keyword: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?q=${encodeURIComponent(keyword)}`)));
});

When('{word} filters courses by modality {string}', async (actorName: string, modality: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?modality=${encodeURIComponent(modality)}`)));
});

When('{word} filters courses by status {string}', async (actorName: string, status: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?status=${encodeURIComponent(status)}`)));
});

When('{word} filters courses by tag {string}', async (actorName: string, tag: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?tag=${encodeURIComponent(tag)}`)));
});

When(
	'{word} searches courses with keyword {string}, modality {string}, and status {string}',
	async (actorName: string, keyword: string, modality: string, status: string) => {
		const url = `/api/courses?q=${encodeURIComponent(keyword)}&modality=${encodeURIComponent(modality)}&status=${encodeURIComponent(status)}`;
		await actorCalled(actorName)
			.whoCan(CallAnApi.at(currentBaseUrl()))
			.attemptsTo(Send.a(GetRequest.to(url)));
	},
);

When('{word} requests page {int} with page size {int}', async (actorName: string, page: number, pageSize: number) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?page=${page}&pageSize=${pageSize}`)));
});

When('{word} sorts courses by {string}', async (actorName: string, sort: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?sort=${encodeURIComponent(sort)}`)));
});

When('{word} requests courses with invalid {string} {string}', async (actorName: string, field: string, value: string) => {
	await actorCalled(actorName)
		.whoCan(CallAnApi.at(currentBaseUrl()))
		.attemptsTo(Send.a(GetRequest.to(`/api/courses?${field}=${encodeURIComponent(value)}`)));
});

Then('the response should contain a paginated list of courses', async () => {
	const responseBody = LastResponse.body<{ items: unknown[]; totalItems: number; totalPages: number }>();
	await actorCalled('Alice').attemptsTo(
		Ensure.that(LastResponse.status(), equals(200)),
		Ensure.that(responseBody.items.length, isGreaterThan(0)),
		Ensure.that(responseBody.totalItems, isGreaterThan(11)),
		Ensure.that(responseBody.totalPages, isGreaterThan(0)),
	);
});

Then('the response should contain courses matching {string}', async (keyword: string) => {
	const responseBody = LastResponse.body<{ items: Array<{ title: string; summary: string; tags: string[] }> }>();
	await actorCalled('Alice').attemptsTo(Ensure.that(LastResponse.status(), equals(200)));

	const lowerKeyword = keyword.toLowerCase();
	const items = await responseBody.answeredBy(actorCalled('Alice'));
	assert.ok(items.items.length > 0, 'expected at least one matching course');
	for (const course of items.items) {
		const text = `${course.title} ${course.summary} ${course.tags.join(' ')}`.toLowerCase();
		assert.ok(text.includes(lowerKeyword), `expected course to match keyword "${keyword}"`);
	}
});

Then('every returned course should have modality {string}', async (modality: string) => {
	const responseBody = LastResponse.body<{ items: Array<{ modality: string }> }>();
	const items = await responseBody.answeredBy(actorCalled('Alice'));
	assert.ok(items.items.length > 0, 'expected at least one course');
	for (const course of items.items) {
		assert.strictEqual(course.modality, modality);
	}
});

Then('every returned course should have status {string}', async (status: string) => {
	const responseBody = LastResponse.body<{ items: Array<{ status: string }> }>();
	const items = await responseBody.answeredBy(actorCalled('Alice'));
	assert.ok(items.items.length > 0, 'expected at least one course');
	for (const course of items.items) {
		assert.strictEqual(course.status, status);
	}
});

Then('every returned course should have the tag {string}', async (tag: string) => {
	const responseBody = LastResponse.body<{ items: Array<{ tags: string[] }> }>();
	const items = await responseBody.answeredBy(actorCalled('Alice'));
	assert.ok(items.items.length > 0, 'expected at least one course');
	const needle = tag.toLowerCase();
	for (const course of items.items) {
		assert.ok(course.tags.map((t) => t.toLowerCase()).includes(needle), `expected course to have tag "${tag}"`);
	}
});

Then('every returned course should match the combined criteria', async () => {
	const responseBody = LastResponse.body<{ items: Array<{ modality: string; status: string; title: string; summary: string }> }>();
	const items = await responseBody.answeredBy(actorCalled('Alice'));
	assert.ok(items.items.length > 0, 'expected at least one course');
	for (const course of items.items) {
		assert.strictEqual(course.modality, 'online');
		assert.strictEqual(course.status, 'active');
		assert.ok(`${course.title} ${course.summary}`.toLowerCase().includes('secure'), 'expected course to match keyword "secure"');
	}
});

Then('the response should contain at most {int} courses', async (count: number) => {
	const responseBody = LastResponse.body<{ items: unknown[] }>();
	await actorCalled('Alice').attemptsTo(Ensure.that(LastResponse.status(), equals(200)), Ensure.that(responseBody.items.length, isLessThan(count + 1)));
});

Then('the courses should be sorted by {string}', async (field: string) => {
	const responseBody = LastResponse.body<{ items: Array<{ createdAt: string; title: string; updatedAt: string }> }>();
	const items = await responseBody.answeredBy(actorCalled('Alice'));
	assert.ok(items.items.length > 1, 'expected at least two courses to compare sort order');
	for (let i = 1; i < items.items.length; i += 1) {
		const previous = items.items[i - 1]?.[field as 'createdAt' | 'updatedAt' | 'title'] ?? '';
		const current = items.items[i]?.[field as 'createdAt' | 'updatedAt' | 'title'] ?? '';
		assert.ok(previous <= current, `expected courses to be sorted by ${field}`);
	}
});

Then('the API should respond with {int} and an INVALID_QUERY_PARAMETER error', async (status: number) => {
	const responseBody = LastResponse.body<{ error: { code: string; details: unknown[] } }>();
	await actorCalled('Alice').attemptsTo(
		Ensure.that(LastResponse.status(), equals(status)),
		Ensure.that(responseBody.error.code, equals('INVALID_QUERY_PARAMETER')),
		Ensure.that(responseBody.error.details.length, isGreaterThan(0)),
	);
});

Then('the response should contain an empty items array', async () => {
	const responseBody = LastResponse.body<{ items: unknown[]; totalItems: number }>();
	await actorCalled('Alice').attemptsTo(
		Ensure.that(LastResponse.status(), equals(200)),
		Ensure.that(responseBody.items.length, equals(0)),
		Ensure.that(responseBody.totalItems, equals(0)),
	);
});
