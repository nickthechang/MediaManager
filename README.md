# MediaManager

Track films, shows and games in a personal library. Save a title once, then log each viewing with its own date, rating and review. The statistics API counts saved titles and watch entries separately.

[Architecture and request flows](docs/architecture.md) · [Angular client](frontend/) · [Spring Boot API](backend/)

## Project status

The Angular client and Java API build separately. The client can render without the API, but catalog results and personal data require a running backend. Bootstrapping an empty PostgreSQL database is [still in progress](https://github.com/nickthechang/MediaManager/issues/8). Use isolated development data.

## Repository layout

| Directory | Contents |
| --- | --- |
| [frontend/](frontend/) | Angular 18, TypeScript, client routes and HTTP services |
| [backend/](backend/) | Java 25, Spring Boot 3.5, Maven wrapper, Flyway migrations and tests |
| [docs/](docs/) | Architecture diagrams and links to the code behind each request |

## Build locally

Use a JDK 25 installation and Node.js 22 with npm. Run each block in a separate terminal starting at the repository root.

### Web client

```sh
cd frontend
npm ci
npm run build
npm start
```

Open [the web app](http://localhost:4200). The [development proxy](frontend/proxy.conf.json) sends requests under `/api`, `/auth`, `/media` and `/users` to `http://localhost:8080`.

### Java API

```sh
cd backend
./mvnw clean compile
```

On Windows, use `.\mvnw.cmd clean compile` from the same directory. Compilation does not start the server or connect to PostgreSQL.

### Configure and run the API

Use a separate PostgreSQL database. Keep local settings in the ignored file `backend/src/main/resources/application-dev.properties` or supply them through the environment. Keep credentials out of Git and the Angular bundle.

| Purpose | Spring properties |
| --- | --- |
| PostgreSQL | `spring.datasource.url`, `spring.datasource.username`, `spring.datasource.password` |
| Authentication | `jwt.secret`, `jwt.expiration` (milliseconds) |
| Catalogs | `tmdb.api.key`, `igdb.client-id`, `igdb.client-secret` |
| Mail | `spring.mail.host` and the settings for a development mail service |

If you used the old layout, your ignored configuration stays in the original directory. Copy the local settings you need to the new path and check the database URL before starting the API.

For a configured development database with the required schema, run these commands from `backend/`.

| Action | macOS or Linux | Windows PowerShell |
| --- | --- | --- |
| Start the API | `./mvnw spring-boot:run -Dspring-boot.run.profiles=dev` | `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=dev"` |
| Run tests | `./mvnw test` | `.\mvnw.cmd test` |

The Spring context test requires its own working application configuration and an isolated database. After the API starts, explore the endpoints in [Swagger UI](http://localhost:8080/swagger-ui/index.html).

## API overview

| Area | Example endpoints |
| --- | --- |
| Accounts | `POST /auth/register`, `POST /auth/login`, `POST /auth/change-password` |
| Password recovery | `POST /auth/forgot-password`, `POST /auth/reset-password` |
| Profile and statistics | `GET /users/me`, `PUT /users/me`, `GET /users/me/stats` |
| Library | `GET /media`, `POST /media`, `PATCH /media/{id}`, `DELETE /media/{id}` |
| Watch diary | `GET /media/{mediaId}/entries`, `POST /media/{mediaId}/entries` |
| Catalog | `GET /api/external/films/discover`, `GET /api/external/games/search` |
