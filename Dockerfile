# ---------- общая основа ----------
FROM python:3.13-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

RUN mkdir -p /app/staticfiles /app/media && useradd --uid 1000 --create-home app && chown -R app:app /app
WORKDIR /app

# ---------- образ для разработки: docker-compose.yml ----------
FROM base AS dev
RUN --mount=type=bind,source=requirements,target=/app/requirements --mount=type=secret,id=pip_ca,target=/etc/ssl/certs/ca-certificates.crt pip install -r requirements/dev.txt
COPY --chown=app:app . .
USER app
EXPOSE 8000
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

# ---------- сборка зависимостей для продакшена ----------
FROM base AS builder
ENV PATH="/opt/venv/bin:$PATH"
RUN --mount=type=bind,source=requirements,target=/app/requirements --mount=type=secret,id=pip_ca,target=/etc/ssl/certs/ca-certificates.crt python -m venv /opt/venv && /opt/venv/bin/pip install -r requirements/base.txt

# ---------- продакшен-образ: docker-compose.prod.yml ----------
FROM base AS prod
ENV PATH="/opt/venv/bin:$PATH" \
    DJANGO_SETTINGS_MODULE=config.settings.prod
COPY --from=builder /opt/venv /opt/venv
COPY --chown=app:app . .
USER app
EXPOSE 8000
ENTRYPOINT ["/app/docker/entrypoint.sh"]
CMD ["gunicorn", "config.wsgi:application", "-c", "docker/gunicorn.conf.py"]
