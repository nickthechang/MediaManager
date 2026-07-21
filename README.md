# Media Manager API

A Spring Boot REST API for managing a personal media library across films, television shows, and video games.

Users can create accounts, maintain their own library, record watch history and reviews, view statistics, and discover media through TMDB and IGDB.

## Features

- User registration and login with JWT authentication
- BCrypt password hashing
- User profile management
- Change-password and password-reset flows
- User-owned media library
- Search, filtering, sorting, and pagination
- Watch diary entries with dates, ratings, reviews, and rewatch tracking
- Library statistics
- TMDB integration for films and television shows
- IGDB integration for video games
- Swagger/OpenAPI documentation
- Flyway database migrations
- WebSocket messaging support

## Tech Stack

- Java 25
- Spring Boot 3.5
- Spring Security and JWT
- Spring Data JPA and Hibernate
- PostgreSQL
- Flyway
- Maven
- TMDB API
- IGDB API
- JUnit and Spring Boot Test
- Swagger/OpenAPI

## Architecture

The application uses a layered, feature-based architecture. Responsibilities are separated into controllers, services, repositories, DTOs, mappers, models, validation, security, and exception handling.

## Running Locally

### Prerequisites

- Java 25
- PostgreSQL
- TMDB API key
- IGDB/Twitch client credentials

Configure your local database, JWT secret, and external API credentials in:
src/main/resources/application-dev.properties


This file is ignored by Git so that credentials are not published.

Run the application:

.\mvnw.cmd spring-boot:run

Open Swagger UI:

http://localhost:8080/swagger-ui/index.html

## Testing

Run the automated tests with:

.\mvnw.cmd test


The current test verifies that the Spring application context, database configuration, repositories, and Flyway migrations load successfully.

## API Overview

| Area | Example endpoints |
|---|---|
| Authentication | `POST /auth/register`, `POST /auth/login` |
| Password management | `POST /auth/change-password`, `POST /auth/forgot-password` |
| Profile | `GET /users/me`, `PUT /users/me`, `GET /users/me/stats` |
| Library | `GET /media`, `POST /media`, `PATCH /media/{id}`, `DELETE /media/{id}` |
| Watch history | `GET /media/{id}/entries`, `POST /media/{id}/entries` |
| External catalog | `/api/external/films/**`, `/api/external/shows/**`, `/api/external/games/**` |

## Project Status

This project is under active development. Upcoming work includes improved external API pagination, provider-side rating filters, caching, idempotent library saves, and timeline reporting.