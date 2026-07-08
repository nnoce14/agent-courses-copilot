import { Given, Then, When } from '@cucumber/cucumber';
import { Ensure, equals } from '@serenity-js/assertions';
import { actorCalled } from '@serenity-js/core';
import { CallAnApi, GetRequest, LastResponse, Send } from '@serenity-js/rest';
import { currentBaseUrl } from '../support/hooks.ts';

Given('the agentCourses API is running', async function (this: void) {
	// The BeforeAll hook in support/hooks.ts has already started the test
	// server; this step exists purely for readability of the scenario.
});

When('{word} checks the health of the API', async (actorName: string) => {
	const actor = actorCalled(actorName).whoCan(CallAnApi.at(currentBaseUrl()));
	// GetRequest.to() produces a Question describing the request; it must be
	// wrapped in Send.a(...) to become a performable Interaction.
	await actor.attemptsTo(Send.a(GetRequest.to('/health')));
});

Then('the API should report that it is healthy', async () => {
	const actor = actorCalled('Alice');
	await actor.attemptsTo(
		Ensure.that(LastResponse.status(), equals(200)),
		Ensure.that(LastResponse.body<{ status: string }>().status, equals('ok')),
		Ensure.that(LastResponse.body<{ service: string }>().service, equals('agentCourses-api')),
		Ensure.that(LastResponse.body<{ projectCode: string }>().projectCode, equals('axc')),
		Ensure.that(LastResponse.body<{ environment: string }>().environment, equals('test')),
	);
});
