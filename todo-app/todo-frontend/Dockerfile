FROM node:24 AS build-stage
WORKDIR /usr/src/app
COPY . .
RUN npm ci
ENV VITE_BACKEND_URL=/api
RUN npm run build

FROM build-stage AS test-stage
RUN npm test

FROM node:24-alpine
WORKDIR /usr/src/app
RUN npm install -g serve@14

COPY --from=test-stage /usr/src/app/dist ./dist
USER node
EXPOSE 5173
CMD ["serve", "-s", "dist", "-l", "5173"]