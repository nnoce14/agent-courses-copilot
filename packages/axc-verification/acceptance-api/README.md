# @axc-verification/acceptance-api

Serenity/JS + Cucumber BDD acceptance tests that prove the `GET /health`
contract end-to-end over real HTTP, and generate the Serenity BDD HTML
report.

## How it works

1. `src/support/test-server.ts` boots the same `domain -> application-services
   -> rest` wiring used by `apps/api`, listening on an ephemeral port.
2. `features/healthcheck.feature` describes the behavior in Gherkin.
3. `src/step-definitions/healthcheck.steps.ts` uses `@serenity-js/rest` to
   call the running server and assert on the response.
4. `pnpm run test:acceptance` runs Cucumber (emitting Serenity JSON artifacts
   to `target/site/serenity`), then `serenity-bdd run` converts them into the
   HTML report at `target/site/serenity/index.html`.

## Requirements

`serenity-bdd run` downloads and executes the Serenity BDD CLI, which is a
Java tool — a JRE must be available on `PATH`. This is listed as a
pre-installed tool for this workspace.
