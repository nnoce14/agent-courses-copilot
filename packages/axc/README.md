# packages/axc

The `axc` layer implements the agentCourses product domain, following a
dependency-inversion / clean-architecture split modeled on
[CellixJs](https://github.com/CellixJs/cellixjs):

```
domain                <- pure DDD domain logic. No framework imports.
  ^
  |
application-services  <- use-case orchestration. Depends only on domain.
  ^
  |
rest                  <- Hono routes. Depends only on application-services.
  ^
persistence            <- storage-agnostic ports. Depends only on domain.
  ^
service-mongoose       <- MongoDB/Mongoose adapters implementing persistence ports.
```

`apps/api` is the **composition root**: it is the only place allowed to
construct concrete adapters (e.g. `@axc/service-mongoose`) and application
services, and to inject them into `@axc/rest`.

## Layering rule (enforced by `packages/axc-verification/archunit-tests`)

- `domain` must not import `rest`, `hono`, `@azure/functions`, `mongoose`, any
  `service-*`/`persistence` implementation, or any `apps/*` composition code.
- `application-services` may depend on `domain` only.
- `rest` may depend on `application-services` (for types) and `hono` only.
- `persistence` may depend on `domain` only; `service-mongoose` implements
  `persistence` ports and may depend on `mongoose`.

## Adding a new bounded context / feature

1. Add domain model(s) under `domain/src/<feature>/`.
2. Add use case(s) under `application-services/src/<feature>/`.
3. Add persistence port(s)/adapter(s) if the feature needs storage.
4. Add route(s) under `rest/src/<feature>/` and wire them in `rest/src/app.ts`.
5. Wire concrete construction/injection in `apps/api`.
6. Add architecture fitness tests, unit tests, and a Serenity/Cucumber feature
   file describing the behavior in `packages/axc-verification/*`.

See the root [README.md](../../README.md) for the full local/agent workflow
and quality gates.
