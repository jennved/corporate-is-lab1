FROM node:24-slim AS build
ARG APP_VERSION=dev
ENV VITE_APP_VERSION=$APP_VERSION
RUN --mount=type=bind,source=frontend,target=/src \
    --mount=type=tmpfs,target=/app \
    --mount=type=secret,id=npm_ca,target=/etc/ssl/certs/ca-certificates.crt \
    cd /app && cp -R /src/. . && \
    npm ci --cache /app/.npm --no-audit --no-fund --cafile=/etc/ssl/certs/ca-certificates.crt && \
    npm run build && cp -R dist /dist

FROM nginx:1.29-alpine AS prod
RUN --mount=type=bind,from=build,source=/dist,target=/dist \
    --mount=type=bind,source=nginx/default.conf,target=/site.conf \
    --mount=type=bind,source=frontend/runtime.sh,target=/runtime.sh \
    cp /site.conf /etc/nginx/conf.d/default.conf && \
    cp -R /dist/. /usr/share/nginx/html/ && chmod -R a+rX /usr/share/nginx/html && \
    cp /runtime.sh /docker-entrypoint.d/40-config.sh && chmod +x /docker-entrypoint.d/40-config.sh
