# Corporate IS — Lab 1

## Лабораторная №1 — Справочник сотрудников в Django Admin

[![Справочник сотрудников в Django Admin](docs/history/01.png)](docs/history/01.png)

[Все этапы разработки](https://github.com/jennved/corporate-is-lab1#как-менялся-сайт) · [Актуальное демо магазина](https://jennved.github.io/corporate-is-lab1/?v=studio2)

Учебный справочник сотрудников на Django 5.2 и PostgreSQL 16. В Django Admin можно искать сотрудников по ФИО и должности, фильтровать по дате приёма.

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

Откройте [Django Admin](http://127.0.0.1:8000/admin/), войдите под созданной учётной записью и в разделе «Сотрудники» нажмите Add. Заполните ФИО, должность и дату приёма, сохраните и повторите ещё дважды. Для быстрого просмотра на пустой базе можно загрузить копию трёх учебных записей командой `python manage.py loaddata demo`. Загрузка файла не создаёт событий в журнале админки.

Во втором терминале с активным окружением проверьте данные и запустите тест формы.

```bash
docker compose exec db psql -U corporate_is -d corporate_is -c "SELECT * FROM employees_employee;"
python manage.py test
```

Для остановки нажмите Ctrl+C в терминале сервера и выполните `docker compose down`. Данные сохранятся в томе pgdata.
