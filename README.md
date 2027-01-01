# Moa

Moa (모아) is a web and phone app that helps gamers find teammates who suit them and are free to play.

**Status:** early development. The app's four tabs are empty screens, and the server has no features yet.

## Requirements

- **Git 2.30 or later.** This repository uses the SHA-256 object format, which older Git versions and some Git tools don't support.
- **Node.js 24.** Runs the app in `web-and-app/`.
- **Java 17 or later.** Runs the server in `server/`.
- **Docker.** Runs the local database. The server's tests need it too.

## Getting started

```bash
git clone https://github.com/YC-0524/Moa.git
cd Moa
```

Moa has two parts that run at the same time, so use two terminals. Start both from the `Moa` folder, with Docker running.

**Terminal 1: database and server**

```bash
docker compose up -d --wait
cd server
./mvnw spring-boot:run
```

On Windows, use `mvnw.cmd` instead of `./mvnw`.

Open http://localhost:8080/actuator/health. It says `"status":"UP"` when the server and the database are both running.

**Terminal 2: app**

```bash
cd web-and-app
npm install
npm run web
```

The app opens at http://localhost:8081.

**To stop:** press `Ctrl+C` in each terminal, then run `docker compose down` from the `Moa` folder. The database keeps its data.

## Project structure

| Path | What it is |
| --- | --- |
| `web-and-app/` | The Expo app for web, iPhone and Android. Each file in `src/app/(tabs)/` is one tab. |
| `server/` | The Spring Boot API |
| `compose.yaml` | The PostgreSQL database for local development |

## Checks

| Run from | Command | What it checks |
| --- | --- | --- |
| `server/` | `./mvnw test` | The server starts and connects to a temporary PostgreSQL database |
| `web-and-app/` | `npm run typecheck` | The app's TypeScript has no type errors |

## Usage

TODO: Short example of Moa in use

## About the SHA-256 format

Git identifies objects in this repository with SHA-256 instead of the default SHA-1. In practice:

- Full commit IDs are 64 characters long, not 40.
- The format was set when the repository was created and can't be changed.
- If a Git client, editor plugin, or CI tool fails to read the repository, check that it supports SHA-256.

To check the format of your clone:

```bash
git rev-parse --show-object-format
```

This should print `sha256`.

To connect an existing local project, its repository must also use SHA-256. Start a new one with:

```bash
git init --object-format=sha256
```

## Contributing

TODO: How to report issues and propose changes

## License

TODO: License.
