FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY angular.json tsconfig*.json ./
COPY src ./src
COPY public ./public
RUN npm run build

FROM nginx:1.29-alpine
COPY --from=build /app/dist/recoveryfit/browser/ /usr/share/nginx/html/
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

ENV BACKEND_URL=http://host.docker.internal:8080
EXPOSE 8080
