# Corporate IS — лабораторные работы №1–3

## Лабораторная №3 — Список сотрудников с названиями отделов

[![Список сотрудников с названиями отделов](docs/history/03.png)](docs/history/03.png)

[Все этапы разработки](https://github.com/jennved/corporate-is-lab1#как-менялся-сайт) · [Актуальное демо магазина](https://jennved.github.io/corporate-is-lab1/?v=studio2)

Учебный справочник сотрудников на Django 5.2 и PostgreSQL 16. В Django Admin можно искать сотрудников по ФИО и должности, фильтровать по дате приёма.

## Лабораторные работы

1. [Лабораторная №1 — Django, PostgreSQL и Docker Compose](https://github.com/jennved/corporate-is-lab1/tree/lab-1). Справочник сотрудников и панель администратора.
2. [Лабораторная №2 — Git и REST API](https://github.com/jennved/corporate-is-lab1/tree/lab-2). Отделы, связи между моделями и Django REST Framework. [Pull Request и саморевью](https://github.com/jennved/corporate-is-lab1/pull/1).
3. [Лабораторная №3 — настройки Django, пользователи и оптимизация SQL](https://github.com/jennved/corporate-is-lab1/tree/lab-3). [Настройки](https://github.com/jennved/corporate-is-lab1/pull/2) · [Пользователи](https://github.com/jennved/corporate-is-lab1/pull/3) · [Логирование и SQL](https://github.com/jennved/corporate-is-lab1/pull/4).

## Первый запуск

Нужны Python 3.12 и Docker с Compose v2. Откройте терминал в корне проекта. Команды для Linux и macOS приведены ниже. В Windows PowerShell замените вторую команду на `.venv\Scripts\Activate.ps1`.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python init_env.py
docker compose up -d --wait
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Скрипт init_env.py один раз создаёт .env из .env.example со случайными ключом и паролем. Сохраните этот файл локально. Для повторного запуска активируйте окружение, выполните `docker compose up -d` и после готовности базы запустите `python manage.py runserver`. Проект предназначен для локальной разработки с DEBUG=True.

## Проверка

Откройте [Django Admin](http://127.0.0.1:8000/admin/), войдите под созданной учётной записью и в разделе «Сотрудники» нажмите Add. Заполните ФИО, должность и дату приёма, сохраните и повторите ещё дважды. Для быстрого просмотра на пустой базе можно загрузить копию трёх сотрудников и двух отделов командой `python manage.py loaddata demo`. Загрузка файла не создаёт событий в журнале админки.

Во втором терминале с активным окружением проверьте данные и запустите тест формы.

```bash
docker compose exec db psql -U corporate_is -d corporate_is -c "SELECT * FROM employees_employee;"
python manage.py test
```

Для остановки нажмите Ctrl+C в терминале сервера и выполните `docker compose down`. Данные сохранятся в томе pgdata.

## Лабораторная №2. REST API

[PR №1 с саморевью](https://github.com/jennved/corporate-is-lab1/pull/1) добавляет отделы. Каждый сотрудник относится максимум к одному отделу. При удалении отдела сотрудники сохраняются, а поле department становится null.

Команды запуска для настроенной базы текущей версии. При первом запуске достаточно инструкции в начале README. Если порт 8000 занят, укажите другой порт после runserver и замените его в адресах.

```bash
python -m pip install -r requirements.txt
docker compose up -d --wait
python manage.py migrate
python manage.py runserver
```

Откройте [интерфейс DRF](http://127.0.0.1:8000/api/) в браузере. Учебный API разрешает изменения без авторизации. Запускайте его только локально с тестовыми данными.

Для обоих ресурсов GET возвращает список, POST создаёт запись. По адресу с ID доступны GET, PUT, PATCH и DELETE. Пример для Bash с демонстрационными данными на пустой базе после `python manage.py loaddata demo` (curl 7.82+).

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
