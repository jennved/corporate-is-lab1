# Corporate IS — лабораторные работы №1–4

## Лабораторная №4 — Сотрудники и отделы в Django Admin

[![Сотрудники и отделы в Django Admin](docs/history/04.png)](docs/history/04.png)

[Все этапы разработки](https://github.com/jennved/corporate-is-lab1#как-менялся-сайт) · [Актуальное демо магазина](https://jennved.github.io/corporate-is-lab1/?v=studio2)

Учебный справочник сотрудников на Django 5.2 и PostgreSQL 16. В Django Admin можно искать сотрудников по ФИО и должности, фильтровать по дате приёма.

## Лабораторные работы

1. [Лабораторная №1 — Django, PostgreSQL и Docker Compose](https://github.com/jennved/corporate-is-lab1/tree/lab-1). Справочник сотрудников и панель администратора.
2. [Лабораторная №2 — Git и REST API](https://github.com/jennved/corporate-is-lab1/tree/lab-2). Отделы, связи между моделями и Django REST Framework. [Pull Request и саморевью](https://github.com/jennved/corporate-is-lab1/pull/1).
3. [Лабораторная №3 — настройки Django, пользователи и оптимизация SQL](https://github.com/jennved/corporate-is-lab1/tree/lab-3). [Настройки](https://github.com/jennved/corporate-is-lab1/pull/2) · [Пользователи](https://github.com/jennved/corporate-is-lab1/pull/3) · [Логирование и SQL](https://github.com/jennved/corporate-is-lab1/pull/4).
4. [Лабораторная №4 — Docker и Git Flow](https://github.com/jennved/corporate-is-lab1/tree/lab-4). Контейнеры Django и PostgreSQL, Ruff и pre-commit.

## Запуск в Docker

Для запуска нужны Git, Docker Engine с Compose v2 или Docker Desktop. Команды для нового клона выполняются в Bash.

```bash
git clone --branch develop https://github.com/jennved/corporate-is-lab1.git
cd corporate-is-lab1
cp .env.example .env
```

В файле `.env` задаются уникальный SECRET_KEY и пароль POSTGRES_PASSWORD. В DATABASE_URL используется тот же пароль. Для генерации обоих значений при наличии Python вместо копирования шаблона доступна команда `python3 init_env.py`.

```bash
docker compose up -d --build
docker compose ps
docker compose exec web python manage.py migrate
docker compose exec web python manage.py createsuperuser
docker compose exec web python manage.py test
```

[Панель администратора](http://localhost:8000/admin/) · [REST API](http://localhost:8000/api/) · [Сотрудники](http://localhost:8000/api/employees/)

Для пустой базы демонстрационные записи загружаются командой `docker compose exec web python manage.py loaddata demo`. Учебный API доступен локально без авторизации.

### Сервисы и данные

Сервис web запускается после успешной проверки db. В контейнере используется адрес db:5432, на хосте — 127.0.0.1 и POSTGRES_HOST_PORT. WEB_PORT задаёт порт веб-сервера на хосте. Исходный код подключён в /app. Изменения Python подхватываются автоматически, после изменения зависимостей требуется повторная сборка.

Данные PostgreSQL хранятся в томе pgdata. Для существующей базы сохраняются прежние имя проекта Compose, POSTGRES_DB, POSTGRES_USER и POSTGRES_PASSWORD. Команда `docker compose down` сохраняет том, а `docker compose down -v` удаляет его вместе с данными.

### Проверки на хосте

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements/dev.txt
pre-commit install
pre-commit run --all-files
```

### Ветки

Релизы хранятся в main, разработка ведётся в develop. Ветки feature/* создаются от develop и возвращаются в неё через Pull Request с merge-коммитом. Ветки release/* создаются от develop, hotfix/* — от main. Релизы и исправления попадают в обе основные ветки.

## Лабораторная №2. REST API

Для обоих ресурсов GET возвращает список, POST создаёт запись. По адресу с ID доступны GET, PUT, PATCH и DELETE. Пример для Bash с демонстрационными данными на пустой базе после `docker compose exec web python manage.py loaddata demo` (curl 7.82+).

```bash
api=http://127.0.0.1:8000/api
curl "$api/departments/"
curl "$api/employees/"
curl "$api/employees/" --json '{"full_name":"Иванова Анна","position":"Менеджер","hired_at":"2026-09-15","department":1}'
```

Из ответа POST скопируйте id созданной записи. Следующие команды изменят и удалят только выбранную запись.

```bash
read -p "ID нового сотрудника: " id
curl "$api/employees/$id/"
curl -X PATCH "$api/employees/$id/" --json '{"position":"Ведущий менеджер"}'
curl -i -X DELETE "$api/employees/$id/"
```

После DELETE ожидается статус 204, при повторном GET по тому же ID — 404.

## Лабораторная №3. Настройки и пользователи

Команды manage.py используют config.settings.dev, WSGI и ASGI — config.settings.prod. В prod список хостов задаёт ALLOWED_HOSTS, а HTTPS обслуживает доверенный прокси, который перезаписывает X-Forwarded-Proto. Проверка конфигурации выполняется командой `python manage.py check --deploy --settings=config.settings.prod`.

### Переход на accounts.User

В исходной базе журнал Django Admin уже ссылался на auth_user. После смены AUTH_USER_MODEL начальная миграция admin стала зависеть от accounts.0001_initial, хотя сама уже была применена. Django обнаружил нарушение порядка миграций и остановился с InconsistentMigrationHistory.

Для новой схемы создана отдельная база PostgreSQL. В ней миграции с самого начала используют accounts_user. Отделы и сотрудники перенесены через dumpdata и loaddata с сохранением идентификаторов. Учётные записи созданы заново и связаны с сотрудниками через OneToOneField.

### Логирование и SQL

Журнал employees выводится в консоль. При LOG_LEVEL=INFO регистрируются создание и удаление сотрудника, при WARNING из этих событий остаётся только удаление. В dev подключены Django Debug Toolbar и журнал SQL с уровнем SQL_LOG_LEVEL (по умолчанию DEBUG).

Число запросов измерено через CaptureQueriesContext для анонимного GET /api/employees/ на 13 сотрудниках из двух отделов.

| Ответ | До оптимизации | После select_related |
| --- | ---: | ---: |
| JSON | 14 | 1 |
| HTML с формой DRF | 15 | 2 |

Поле department_name вызывало 13 однотипных запросов к отделам. Один и тот же отдел загружался 7 раз, второй — 6 раз. После select_related("department") данные сотрудников и названия отделов приходят одним запросом с LEFT OUTER JOIN. В HTML остаётся отдельный запрос для списка отделов в форме.
