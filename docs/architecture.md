# How MediaManager works

The Angular client and Spring Boot API live in one repository and build separately. The API owns database access and calls the external catalogs. These diagrams trace the source code. Live integration with an empty database is still pending.

## Request paths during development

```mermaid
flowchart TD
    A["Browser · Angular on port 4200"] -->|HTTP| P["Angular development proxy"]
    P --> B["Spring Boot on port 8080"]
    B -->|Library and diary| C["Spring Data JPA and Hibernate"]
    C --> D[("PostgreSQL")]
    B -->|Films and shows| E["TMDB"]
    B -->|Games| F["IGDB"]
    G["Flyway migrations at startup"] --> D
```

The [proxy configuration](../frontend/proxy.conf.json) maps four URL prefixes to the API. The [security configuration](../backend/src/main/java/com/nick/MediaTracker/security/config/SecurityConfig.java) permits public catalog GET requests and checks authentication for private data.

## Follow a film through the system

| User action | Entry point in Angular | Responsibility in Java |
| --- | --- | --- |
| Browse films | [Discover page](../frontend/src/app/features/media/pages/discover.page.ts) | [ExternalApiController](../backend/src/main/java/com/nick/MediaTracker/external/controller/ExternalApiController.java) handles `GET /api/external/films/discover` and passes the page number to [ExternalApiService](../backend/src/main/java/com/nick/MediaTracker/external/service/ExternalApiService.java). |
| Save a film | [MediaService.createMedia](../frontend/src/app/features/media/services/media.service.ts) | [MediaService](../backend/src/main/java/com/nick/MediaTracker/media/service/MediaService.java) associates the saved title with the signed-in user. |
| Log a viewing | [MediaService.createWatchEntry](../frontend/src/app/features/media/services/media.service.ts) | [MediaWatchEntryService](../backend/src/main/java/com/nick/MediaTracker/media/entry/service/MediaWatchEntryService.java) looks up the title by ID and user before saving a diary entry. |
| Check statistics | [AuthService.getStats](../frontend/src/app/features/auth/services/auth.service.ts) | [UserService.getStats](../backend/src/main/java/com/nick/MediaTracker/user/service/UserService.java) combines counts and ratings for the signed-in user. |

## Why one film can count twice

A user saves one film, then logs a viewing in December and another in January. The library contains one title. The diary contains two entries. In January, the current-year count includes only the second entry.

```mermaid
flowchart TD
    A["GET /users/me/stats"] --> B["UserController"]
    B --> C["UserService identifies the signed-in user"]
    C --> D["MediaRepository"]
    C --> E["MediaWatchEntryRepository"]
    D -->|Saved titles| F["UserStatsResponseDto"]
    E -->|All viewings, this year's viewings and average rating| F
    F --> G["JSON response"]
```

[MediaRepository](../backend/src/main/java/com/nick/MediaTracker/media/repository/MediaRepository.java) counts library items. [MediaWatchEntryRepository](../backend/src/main/java/com/nick/MediaTracker/media/entry/repository/MediaWatchEntryRepository.java) counts diary entries and excludes missing ratings from the average.

## Troubleshooting

- If Discover shows a connection refusal in the Angular terminal, check the API listener on port 8080 first. A successful frontend build alone cannot verify the API.
- If the backend fails on a fresh database, check the [Flyway scripts](../backend/src/main/resources/db/migration/) and [issue #8](https://github.com/nickthechang/MediaManager/issues/8). V2 expects an existing media table.
