# Full Stack Open - Containers

This project contains my solutions for the [Full Stack Open Containers](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers) course offered by the University of Helsinki. It is built around a **todo application** that lets users list, add, complete and delete todos. The frontend is built with **React and Vite**, the backend with **Express**, the data is kept in **MongoDB** and a todo counter in **Redis**. The whole application is containerized with **Docker** and **Docker Compose**, served through an **Nginx** reverse proxy, and verified with **Playwright** end-to-end tests that run automatically in **GitHub Actions**.

## 📜 Certificate of Completion

After completing all the exercises of the course, I earned the following certificate from the University of Helsinki:

**Containers Certificate**: [View Certificate](https://courses.mooc.fi/certificates/validate/xwqynktcpv2eau8)

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel](https://part12-todo-app.vercel.app/)

## 🔗 Second Repository

My own full stack application, containerized as part of the course, is kept in a separate repository:

👉 [full-stack-open-guestbook-containers](https://github.com/realNormanik/full-stack-open-guestbook-containers)

## 🧰 Tech Stack

| Area             | Technology                                          |
| ---------------- | --------------------------------------------------- |
| Containers       | Docker, Docker Compose, multi-stage builds          |
| Reverse proxy    | Nginx 1.29                                          |
| Frontend         | React 19, Vite, Axios                               |
| Backend          | Node.js 24, Express 5, Mongoose                     |
| Database         | MongoDB                                             |
| Cache / counter  | Redis                                               |
| Testing and CI   | Vitest, Testing Library, Playwright, GitHub Actions |

## 🗂️ Project Structure

```
full-stack-open-containers/
├── .github/
│   └── workflows/
│       └── e2e-tests.yml
├── answers/
│   ├── .keep
│   ├── exercise1.txt
│   ├── exercise2.txt
│   ├── exercise3.txt
│   ├── exercise4.txt
│   ├── exercise8.txt
│   └── exercise11.txt
├── todo-app/
│   ├── todo-backend/
│   │   ├── bin/
│   │   │   └── www
│   │   ├── mongo/
│   │   │   ├── models
│   │   │   │   └── Todo.js
│   │   │   ├── index.js
│   │   │   └── mongo-init.js
│   │   ├── redis/
│   │   │   └── index.js
│   │   ├── routes/
│   │   │   ├── index.js
│   │   │   └── todos.js
│   │   ├── util/
│   │   │   └── config.js
│   │   ├── .dockerignore
│   │   ├── .gitignore
│   │   ├── app.js
│   │   ├── dev.Dockerfile
│   │   ├── docker-compose.dev.yml
│   │   ├── docker-compose.yml
│   │   ├── Dockerfile
│   │   ├── package-lock.json
│   │   └── package.json
│   ├── todo-frontend/
│   │   ├── public/
│   │   │   └── favicon.ico
│   │   ├── src/
│   │   │   ├── Todos/
│   │   │   │   ├── Form.jsx
│   │   │   │   ├── List.jsx
│   │   │   │   ├── Todo.jsx
│   │   │   │   ├── Todo.test.jsx
│   │   │   │   └── TodoView.jsx
│   │   │   ├── util/
│   │   │   │   └── apiClient.js
│   │   │   ├── App.jsx
│   │   │   ├── index.css
│   │   │   └── main.jsx
│   │   ├── .dockerignore
│   │   ├── .gitignore
│   │   ├── dev.Dockerfile
│   │   ├── docker-compose.dev.yml
│   │   ├── Dockerfile
│   │   ├── eslint.config.js
│   │   ├── index.html
│   │   ├── package-lock.json
│   │   ├── package.json
│   │   └── vite.config.js
│   ├── docker-compose.dev.yml
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── nginx.dev.conf
├── todo-tests/
│   ├── tests/
│   │   └── todo-app.spec.js
│   ├── package-lock.json
│   ├── package.json
│   └── playwright.config.js
├── .gitignore
└── README.md
```

## ✅ Features Overview

### 📝 Todo application

- The frontend lists todos, adds new ones, marks them as done and deletes them.
- The backend exposes `GET` and `POST /todos`, and `GET`, `PUT` and `DELETE /todos/:id`. A todo that does not exist results in `404`.

### 📊 Statistics

- Every created todo increments the `added_todos` counter in Redis.
- `GET /statistics` returns the counter as `{ "added_todos": 0 }`.

### 🔀 Reverse proxy

- Nginx is the only service exposed by the root Compose files, on port `8080`.
- Requests to `/` go to the frontend, and requests to `/api/` go to the backend with the `/api` prefix removed.
- The development configuration also forwards the `Upgrade` header, which Vite hot reloading needs.

### 🛠️ Development environment

- The source code is mounted as a volume, so changes are visible without rebuilding the image.
- The frontend runs the Vite development server and the backend runs `nodemon`.

### 🚢 Production environment

- The frontend image uses a multi-stage build: it builds the application, runs the tests (a failing test stops the build) and serves the static files with `serve`.
- The backend image installs only production dependencies and runs as the `node` user.
- All services restart automatically unless they are stopped.

## 🗄️ Data Storage

| Service   | Stored data                  | Persistence                                |
| --------- | ---------------------------- | ------------------------------------------ |
| `mongo`   | todos (`text`, `done`)       | named volume                               |
| `redis`   | `added_todos` counter        | named volume with append-only file enabled |

The `mongo-init.js` script creates the database user, the `todos` collection and two example todos when the database is initialized for the first time. The development and production setups use separate volumes.

## 🏁 Exercises Overview

During the development of the project in the Full Stack Open course, the following tasks were performed.

### 1: Using a computer (without a graphical user interface)

- Set up the submission repository and saved the output of `curl http://helsinki.fi` to `answers/exercise1.txt`.

### 2: Running your second container

- Ran an Ubuntu container and created `/usr/src/app/index.js` inside it.

### 3: Ubuntu 101

- Installed Nano in the container and edited the `index.js` file.

### 4: Ubuntu 102

- Installed Node.js in the container and ran the script.

### 5: Containerizing a Node application

- Created the `Dockerfile` for `todo-backend` and ran the application with the visit counter working.

### 6: Docker compose

- Added `todo-backend/docker-compose.yml`.

### 7: Little bit of MongoDB coding

- Implemented `GET /todos/:id` and `PUT /todos/:id`.

### 8: Mongo CLI

- Accessed the database with `mongosh` through `docker exec` and added a todo.

### 9: Set up Redis for the project

- Added the Redis service and connected the backend with `REDIS_URL`.

### 10: Get Set Ready!

- Implemented the todo counter and the `GET /statistics` endpoint.

### 11: Redis CLI

- Inspected, changed and deleted the counter with `redis-cli`.

### 12: Persisting data in Redis

- Added a volume for Redis, so the counter survives recreating the containers.

### 13: Todo application frontend

- Containerized the frontend and passed `VITE_BACKEND_URL` to the build with `ENV`.

### 14: Testing during the build process

- Extracted the `Todo` component, wrote tests for it and added a test stage to the image build.

### 15: Set up a frontend development environment

- Added `todo-frontend/docker-compose.dev.yml` with volumes.

### 16: Run todo-backend in a development container

- Added `dev.Dockerfile` and configured volumes, `nodemon` and the connections to MongoDB and Redis.

### 17: Set up an Nginx reverse proxy server in front of todo-frontend

- Added `nginx.dev.conf` and the root `docker-compose.dev.yml`.

### 18: Configure the Nginx server to be in front of todo-backend

- Added the backend and its dependencies, and proxied `/api/` to it.

### 19: Connect the services, todo-frontend with todo-backend

- Set `VITE_BACKEND_URL` to `/api` and removed the published ports from all services except Nginx.

### 20: Containerized production env

- Created the production `docker-compose.yml` and `nginx.conf` with Nginx, frontend, backend, MongoDB and Redis.

### 21: The smoke test

- Ran the Playwright tests locally and added them to GitHub Actions.

### 22–23: Own application

- Completed in the [full-stack-open-guestbook-containers](https://github.com/realNormanik/full-stack-open-guestbook-containers) repository.

### 24: Your GitHub repository

- Submitted this repository together with the link to the second repository.

## 💻 Installation and Running

Docker with Docker Compose is required.

1. Clone the repository and go to the application directory:

```bash
git clone https://github.com/realNormanik/full-stack-open-containers.git
cd full-stack-open-containers/todo-app
```

2. Start the production environment:

```bash
docker compose up --build
```

The application is available at [http://localhost:8080](http://localhost:8080).

### Development environment

Build the development images, then start the services:

```bash
docker build -t todo-front-dev -f todo-frontend/dev.Dockerfile todo-frontend
docker build -t todo-back-dev -f todo-backend/dev.Dockerfile todo-backend
docker compose -f docker-compose.dev.yml up
```

### Running the tests

With the production environment running, open a second terminal in the root of the repository (Node.js is required):

```bash
cd todo-tests
npm install
npx playwright install chromium
npm run test:e2e
```

In GitHub Actions the workflow builds the images, starts the services and runs the tests on every push to `main` or `master`.

## 🧠 Notes

- The database credentials in the Compose files are example values for local use only.
- Stop one environment before starting the other, because both publish port `8080`.
- `docker compose down` keeps the data, and `docker compose down -v` also removes the volumes.

## 📌 Conclusion

Completing the Containers part of Full Stack Open showed me how to package an application into images, run several services together with Docker Compose, separate development and production environments, put an Nginx reverse proxy in front of the services, persist data in volumes, and test the whole setup automatically on every push.
