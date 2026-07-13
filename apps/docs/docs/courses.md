---
id: courses
title: Course Catalog API
sidebar_position: 2
---

# Course Catalog API

`GET /api/courses` searches the training course catalog. Results are
paginated and can be filtered by keyword, modality, status, and tag.

## Endpoint

```http
GET /api/courses
```

## Query parameters

| Parameter | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `q` | `string` | No | — | Keyword searched across `title`, `summary`, and `tags` (case-insensitive). |
| `modality` | `string` | No | — | Filter by delivery mode: `online`, `in-person`, or `hybrid`. |
| `status` | `string` | No | — | Filter by lifecycle state: `draft`, `active`, or `retired`. |
| `tag` | `string` | No | — | Filter by a single tag (case-insensitive exact match). |
| `page` | `integer` | No | `1` | Page number (must be ≥ 1). |
| `pageSize` | `integer` | No | `10` | Number of items per page (must be between 1 and 50). |
| `sort` | `string` | No | `title` | Sort field: `title`, `createdAt`, or `updatedAt`. |

## Successful response

`200 OK`

```json
{
  "items": [
    {
      "id": "course-001",
      "title": "AI Security Foundations",
      "summary": "Introductory course on secure AI-assisted development.",
      "modality": "online",
      "status": "active",
      "tags": ["ai", "security"],
      "createdAt": "2026-01-15T00:00:00.000Z",
      "updatedAt": "2026-06-01T00:00:00.000Z"
    }
  ],
  "page": 1,
  "pageSize": 5,
  "totalItems": 1,
  "totalPages": 1
}
```

| Field | Type | Description |
| --- | --- | --- |
| `items` | `Course[]` | Courses matching the query. |
| `page` | `integer` | Current page number. |
| `pageSize` | `integer` | Requested page size. |
| `totalItems` | `integer` | Total number of matching courses. |
| `totalPages` | `integer` | Total number of pages. |

## Error response

`400 Bad Request` is returned when one or more query parameters are invalid.

```json
{
  "error": {
    "code": "INVALID_QUERY_PARAMETER",
    "message": "One or more query parameters are invalid.",
    "details": [
      {
        "field": "pageSize",
        "message": "pageSize must be an integer between 1 and 50."
      }
    ]
  }
}
```

## Where the contract is defined and reused

- **Domain**: `packages/axc/domain/src/courses/course.ts` defines the `Course`
  type, enums, and search criteria; `course.fixture.ts` seeds the catalog.
- **Application services**: `packages/axc/application-services/src/courses/search-courses.query.ts`
  validates query parameters and orchestrates the search use case.
- **Persistence adapter**: `packages/axc/service-mongoose/src/courses/in-memory-course.repository.ts`
  provides a runnable, testable repository implementation.
- **REST**: `packages/axc/rest/src/courses/courses.route.ts` exposes `GET /api/courses`.
- **Composition root**: `apps/api/src/app.ts` wires the repository and use case.
- **Acceptance tests**: `packages/axc-verification/acceptance-api/features/courses.feature`
  covers the main success path, filters, pagination, sorting, validation, and no-match results.

## Try it locally

```bash
pnpm run dev
curl "https://api.localhost/api/courses?q=security&modality=online&status=active&tag=ai&page=1&pageSize=5&sort=title"
```
