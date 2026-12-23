# Corporate IS — лабораторные работы №1–10

Учебный интернет-магазин со справочником сотрудников на Django 6.1 и PostgreSQL 16. В Django Admin можно искать сотрудников по ФИО и должности, фильтровать по дате приёма.

[**Открыть демо магазина и протестировать**](https://jennved.github.io/corporate-is-lab1/?v=studio2) · [Как менялся сайт — 10 снимков](#как-менялся-сайт) · [Скачать демо для браузера](https://raw.githubusercontent.com/jennved/corporate-is-lab1/main/docs/shop-demo.zip)

**Это только демо.** Заказы учебные, без оплаты и реальной доставки. Для проверки добавьте товар в корзину, оформите заказ как покупатель и в этой же вкладке выберите «Менеджер» → «Заказы магазина».

[![Открыть актуальную витрину магазина «Полка»](docs/catalog.png)](https://jennved.github.io/corporate-is-lab1/?v=studio2)

В демо доступны три режима. Гость просматривает каталог и наполняет корзину. Покупатель оформляет заказ с доставкой или самовывозом, применяет промокод `STUDENT10` и видит свои заказы. Менеджер просматривает все заказы, меняет статус и указывает причину отмены.

Переключатель ролей сохраняет изменения до перезагрузки страницы. Данные вымышлены. Для проверки JWT, прав на сервере, базы данных и отправки писем нужен локальный запуск.

Для просмотра без сети распакуйте ZIP и откройте `shop-demo.html` в браузере.

## Как менялся сайт

[01–04 · Справочник](#directory) · [05–07 · Магазин на Django](#shop) · [08–10 · React](#react)

Нажмите на снимок, чтобы рассмотреть его целиком. Ссылка под ним открывает код соответствующей лабораторной.

<a id="directory"></a>

### 01–04 · Справочник и API

| 01 · Справочник сотрудников | 02 · Карточка сотрудника в API |
| --- | --- |
| [![Справочник сотрудников](docs/history/01.png)](docs/history/01.png) | [![Карточка сотрудника в API](docs/history/02.png)](docs/history/02.png) |
| Имя, должность и дата приёма в Django Admin. | У сотрудника появилась связь с отделом. |
| [Код lab-1](https://github.com/jennved/corporate-is-lab1/tree/lab-1) | [Код lab-2](https://github.com/jennved/corporate-is-lab1/tree/lab-2) |

| 03 · Список с названиями отделов | 04 · Справочник с отделами |
| --- | --- |
| [![Список с названиями отделов](docs/history/03.png)](docs/history/03.png) | [![Справочник с отделами](docs/history/04.png)](docs/history/04.png) |
| Названия отделов загружаются вместе с сотрудниками. | Django перенесён в Docker. Интерфейс админки сохранён. |
| [Код lab-3](https://github.com/jennved/corporate-is-lab1/tree/lab-3) | [Код lab-4](https://github.com/jennved/corporate-is-lab1/tree/lab-4) |

<a id="shop"></a>

### 05–07 · Магазин на Django

| 05 · Каталог на Django | 06 · Корзина с двумя товарами | 07 · Оформление заказа |
| --- | --- | --- |
| [![Каталог на Django](docs/history/05.png)](docs/history/05.png) | [![Корзина с двумя товарами](docs/history/06.png)](docs/history/06.png) | [![Оформление заказа](docs/history/07.png)](docs/history/07.png) |
| На смену справочнику как главному экрану пришла витрина. | Можно менять количество и удалять позиции. | Выпуск с HTTPS и проверкой телефона. На снимке — форма заказа. |
| [Код lab-5](https://github.com/jennved/corporate-is-lab1/tree/lab-5) | [Код lab-6](https://github.com/jennved/corporate-is-lab1/tree/lab-6) | [Код lab-7](https://github.com/jennved/corporate-is-lab1/tree/lab-7) |

<a id="react"></a>

### 08–10 · Витрина на React

| 08 · Каталог на React | 09 · Гостевая корзина на React | 10 · Карточка товара на React |
| --- | --- | --- |
| [![Каталог на React](docs/history/08.png)](docs/history/08.png) | [![Гостевая корзина на React](docs/history/09.png)](docs/history/09.png) | [![Карточка товара на React](docs/history/10.png)](docs/history/10.png) |
| Фильтры восстанавливаются из адреса страницы. | При входе гостевые позиции переносятся в корзину покупателя. | Собранный клиент с прямой ссылкой на товар. |
| [Код lab-8](https://github.com/jennved/corporate-is-lab1/tree/lab-8) | [Код lab-9](https://github.com/jennved/corporate-is-lab1/tree/lab-9) | [Код lab-10](https://github.com/jennved/corporate-is-lab1/tree/lab-10) |

Снимки сделаны по меткам лабораторных на учебных данных. Для № 5–10 использована изолированная база без расширения pg_trgm. Поиск с опечатками на снимках не проверялся.

[Открыть сегодняшнюю версию магазина «Полка»](https://jennved.github.io/corporate-is-lab1/?v=studio2) · Демо без оплаты и доставки.

## Лабораторные работы

1. [Лабораторная №1 — Django, PostgreSQL и Docker Compose](https://github.com/jennved/corporate-is-lab1/tree/lab-1). Справочник сотрудников и панель администратора.
2. [Лабораторная №2 — Git и REST API](https://github.com/jennved/corporate-is-lab1/tree/lab-2). Отделы, связи между моделями и Django REST Framework. [Pull Request и саморевью](https://github.com/jennved/corporate-is-lab1/pull/1).
3. [Лабораторная №3 — настройки Django, пользователи и оптимизация SQL](https://github.com/jennved/corporate-is-lab1/tree/lab-3). [Настройки](https://github.com/jennved/corporate-is-lab1/pull/2) · [Пользователи](https://github.com/jennved/corporate-is-lab1/pull/3) · [Логирование и SQL](https://github.com/jennved/corporate-is-lab1/pull/4).
4. [Лабораторная №4 — Docker и Git Flow](https://github.com/jennved/corporate-is-lab1/tree/lab-4). Контейнеры Django и PostgreSQL, Ruff и pre-commit.
5. [Лабораторная №5 — каталог интернет-магазина](https://github.com/jennved/corporate-is-lab1/tree/lab-5). Поиск PostgreSQL, фильтры, регистрация, отзывы и REST API.
6. [Лабораторная №6 — корзина, заказы и JWT](https://github.com/jennved/corporate-is-lab1/tree/lab-6). [Оформление и панель менеджера](https://github.com/jennved/corporate-is-lab1/pull/7).
7. [Лабораторная №7 — HTTPS, Git Flow и резервное копирование](https://github.com/jennved/corporate-is-lab1/tree/lab-7). [Журнал изменений](CHANGELOG.md).
8. [Лабораторная №8 — каталог на React и TypeScript](https://github.com/jennved/corporate-is-lab1/tree/lab-8). [Ревью ProductList](REVIEW.md).
9. [Лабораторная №9 — авторизация, корзина и заказы на React](https://github.com/jennved/corporate-is-lab1/tree/lab-9). [Ревью обновления корзины](REVIEW.md).
10. [Лабораторная №10 — публикация React через nginx и откат версий](https://github.com/jennved/corporate-is-lab1/tree/lab-10). [Ревью конфигурации](REVIEW.md).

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
docker compose exec web python manage.py setup_groups
docker compose exec web python manage.py seed_catalog --images
docker compose exec web python manage.py createsuperuser
docker compose exec web python manage.py test --settings=config.settings.test
```

[Витрина](http://localhost:8000/) · [Панель администратора](http://localhost:8000/admin/) · [REST API](http://localhost:8000/api/) · [Сотрудники](http://localhost:8000/api/employees/)

Для пустой базы демонстрационные записи загружаются командой `docker compose exec web python manage.py loaddata demo`. Чтение каталога доступно без входа. Для публикации отзыва требуется авторизация.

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

В текущей версии запросы к сотрудникам и отделам требуют токена с правами на соответствующую операцию. Переменная ACCESS содержит действующий access-токен. Для обоих ресурсов GET возвращает список, POST создаёт запись. По адресу с ID доступны GET, PUT, PATCH и DELETE. Пример для Bash с демонстрационными данными на пустой базе после `docker compose exec web python manage.py loaddata demo` (curl 7.82+).

```bash
api=http://127.0.0.1:8000/api
curl -H "Authorization: Bearer $ACCESS" "$api/departments/"
curl -H "Authorization: Bearer $ACCESS" "$api/employees/"
curl -H "Authorization: Bearer $ACCESS" "$api/employees/" --json '{"full_name":"Иванова Анна","position":"Менеджер","hired_at":"2026-09-15","department":1}'
```

Из ответа POST скопируйте id созданной записи. Следующие команды изменят и удалят только выбранную запись.

```bash
read -p "ID нового сотрудника: " id
curl -H "Authorization: Bearer $ACCESS" "$api/employees/$id/"
curl -X PATCH -H "Authorization: Bearer $ACCESS" "$api/employees/$id/" --json '{"position":"Ведущий менеджер"}'
curl -i -X DELETE -H "Authorization: Bearer $ACCESS" "$api/employees/$id/"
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

## Лабораторная №5. Каталог

Команда `seed_catalog --images` загружает 10 категорий и 30 товаров с изображениями. Повторный запуск обновляет записи по артикулу. Витрина выводит по 12 товаров на страницу, API товаров, сотрудников и отделов — по 20 записей в поле `results`.

| Адрес | Назначение |
| --- | --- |
| [Каталог](http://localhost:8000/) | Поиск, фильтрация, сортировка и переход по страницам |
| [Регистрация](http://localhost:8000/accounts/signup/) | Создание учётной записи покупателя |
| [Категории](http://localhost:8000/api/catalog/categories/) | Список категорий с указанием родителя |
| [Товары](http://localhost:8000/api/catalog/products/?category=kettles&price_max=3000&ordering=price) | Чайники до 3000 ₽ по возрастанию цены |
| [Отзывы](http://localhost:8000/api/catalog/products/nb-001/reviews/) | GET возвращает опубликованные отзывы, POST принимает оценку от 1 до 5 и текст |

Параметры витрины и API совпадают — `q`, `category`, `price_min`, `price_max`, `in_stock`, `on_sale`, `ordering` и `page`. Поиск учитывает русские словоформы, фразы в кавычках и исключения через минус. При опечатке витрина предлагает похожие названия.

Один покупатель может оставить один отзыв на товар. Скрытые отзывы не участвуют в расчёте рейтинга.

Тесты каталога запускаются командой `docker compose exec web python manage.py test catalog`.

## Лабораторная №6. Корзина и заказы

[Корзина](http://localhost:8000/cart/) · [Мои заказы](http://localhost:8000/orders/) · [Панель менеджера](http://localhost:8000/admin/orders/order/) · [Mailpit](http://localhost:8025/)

При входе гостевая корзина объединяется с корзиной покупателя. При оформлении PostgreSQL блокирует строки товаров в порядке их идентификаторов. В заказе сохраняются цена и название на момент покупки. Курьерская доставка стоит 500 ₽ при сумме после скидки меньше 5 000 ₽. Самовывоз бесплатный.

### Отмена и лимит промокода

Отмена возвращает товары на склад. Счётчик промокода сохраняет каждое успешное оформление, включая отменённые заказы. Для акции с ограниченным числом применений это исключает повторное использование одного места в лимите через цикл покупок и отмен. При ошибке оформления транзакция откатывается, и попытка не учитывается.

### Доступ и уведомления

Команда `setup_groups` создаёт группу «Менеджеры магазина». У менеджера включён статус персонала, назначена эта группа и заполнена карточка сотрудника. Статус заказа меняется через действия в админке или API. Удаление заказов в админке запрещено. После фиксации транзакции письма поступают на SMTP-сервер mailpit:1025.

| Метод и путь | Назначение |
| --- | --- |
| POST `/api/auth/token/` | По username и password выдаёт access на 15 минут и refresh на 7 дней |
| POST `/api/auth/token/refresh/` | Обновляет access по refresh |
| GET `/api/cart/` | Содержимое корзины и итоговая стоимость |
| POST `/api/cart/items/` | Добавление товара по product и quantity |
| PATCH, DELETE `/api/cart/items/<product_id>/` | Изменение количества или удаление |
| GET, POST `/api/orders/` | Список заказов или оформление из корзины |
| GET `/api/orders/<id>/` | Состав, суммы и история заказа |
| POST `/api/orders/<id>/cancel/` | Отмена собственного нового заказа |
| POST `/api/orders/<id>/status/` | Изменение статуса с правом orders.change_order |

Каталог доступен без входа. Защищённые маршруты принимают `Authorization: Bearer <access>` или сессию Django. Без авторизации API возвращает 401, при нехватке прав — 403. Для покупателя чужой заказ возвращает 404. Чтение списка сотрудников требует права `employees.view_employee`.

### Тесты и покрытие

```bash
docker compose exec web python manage.py test --settings=config.settings.test
docker compose exec web coverage run manage.py test --settings=config.settings.test
docker compose exec web coverage report
```

В контейнере прошли 37 тестов. Покрытие строк кода — **88%**. Дополнительные проверки охватывают недоступность почты после оформления, ограничение количества товара при PATCH и запрет отмены чужого заказа.

## Локальный стенд HTTPS

Окружение разработки использует [.env.example](.env.example), стенд — [.env.prod.example](.env.prod.example). APP_VERSION соответствует версии кода и тегу образа shop-web. SECRET_KEY подписывает данные Django, POSTGRES_DB, POSTGRES_USER и POSTGRES_PASSWORD задают отдельную базу, ALLOWED_HOSTS и CSRF_TRUSTED_ORIGINS ограничивают хосты и источники запросов. GUNICORN_WORKERS задаёт число процессов, LOG_LEVEL — уровень логирования.

Первый запуск из корня проекта в Bash с OpenSSL и Python 3

```bash
umask 077
mkdir -p nginx/certs backups
python3 - <<'PY'
import secrets
from pathlib import Path
template = Path(".env.prod.example").read_text()
with open(".env.prod", "x") as file:
    file.write(template.replace("change-me-50-random-characters", secrets.token_urlsafe(55))
                       .replace("change-me", secrets.token_hex(24)))
PY
openssl req -x509 -nodes -newkey rsa:2048 -days 365 -keyout nginx/certs/localhost.key -out nginx/certs/localhost.crt -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
prod() { docker compose -f docker-compose.prod.yml --env-file .env.prod "$@"; }
prod up -d --build --wait
prod exec web python manage.py check --deploy
prod exec web python manage.py seed_catalog --images
prod exec web python manage.py setup_groups
prod exec web python manage.py createsuperuser
curl --cacert nginx/certs/localhost.crt https://localhost/healthz/
```

[Магазин](https://localhost/) использует самоподписанный сертификат. [Mailpit стенда](http://127.0.0.1:8026/) принимает письма с заказами. PostgreSQL доступен только в сети Compose.

### Резервная копия

```bash
prod exec -T db pg_dump -U shop -Fc -f /tmp/shop.dump shop
prod cp db:/tmp/shop.dump backups/shop.dump
prod cp backups/shop.dump db:/tmp/restore.dump
prod exec -T db createdb -U shop shop_restore
prod exec -T db pg_restore -U shop --exit-on-error -d shop_restore /tmp/restore.dump
prod exec -T db psql -U shop -d shop_restore -c 'SELECT count(*) FROM orders_order'
```

Восстановление выполняется в пустую базу shop_restore. Для отката между совместимыми версиями 1.0.1 и 1.0.0 при наличии обоих образов значение APP_VERSION в .env.prod меняется на целевую версию. Команда `prod up -d --no-build` переключает образ, `prod restart nginx` обновляет адрес приложения. Команда `prod down` останавливает стенд с сохранением томов.

## Контрольная точка №1

[Версия 1.1.0](https://github.com/jennved/corporate-is-lab1/tree/v1.1.0) · номер в группе 3

- [№4. Сообщить о поступлении](https://github.com/jennved/corporate-is-lab1/pull/14). На странице отсутствующего товара доступна подписка по email. При пополнении с нуля после фиксации транзакции отправляется письмо со ссылкой. SHOP_URL задаёт адрес магазина для писем.
- [№9. Кэш каталога](https://github.com/jennved/corporate-is-lab1/pull/15). Дерево категорий и данные карточки хранятся в Redis до пяти минут. Изменения товара, категории или отзыва сбрасывают кэш. REDIS_URL задаёт адрес Redis. При недоступности сервера данные читаются из PostgreSQL. В тестах используется LocMemCache.

### Демонстрационные учётные записи

После миграций и `setup_groups` в окружении разработки следующие команды создают покупателя `demo_buyer` и менеджера `demo_manager` без прав суперпользователя. Пароли задаются интерактивно.

```bash
docker compose exec web python manage.py shell -c '
from datetime import date
from accounts.models import User
from employees.models import Employee, Department
from django.contrib.auth.models import Group
from django.db import transaction
with transaction.atomic():
    User.objects.create_user("demo_buyer", email="buyer@example.com")
    department, _ = Department.objects.get_or_create(name="Продажи")
    employee = Employee.objects.create(full_name="Анна Иванова", position="Менеджер", hired_at=date.today(), department=department)
    manager = User.objects.create_user("demo_manager", email="manager@example.com", employee=employee, is_staff=True)
    manager.groups.add(Group.objects.get(name="Менеджеры магазина"))
'
docker compose exec web python manage.py changepassword demo_buyer
docker compose exec web python manage.py changepassword demo_manager
```

При обновлении стенда с 1.0.1 в .env.prod добавляются SHOP_URL=https://localhost и REDIS_URL=redis://redis:6379/0. Для сборки версии 1.1.0 используется APP_VERSION=1.1.0. Миграция добавляет таблицу подписок и совместима с кодом 1.0.1. Для отката и возврата меняется APP_VERSION, затем выполняются `prod up -d --no-build` и `prod restart nginx`.

## Каталог React

После запуска окружения разработки и загрузки каталога [витрина React](http://localhost:5173/) доступна на порту FRONTEND_HOST_PORT (по умолчанию 5173). Сервис frontend запускает Vite на Node.js 24. Прокси передаёт /api и /media в Django с исходным Host. HTML-витрина доступна на порту WEB_PORT, по умолчанию 8000.

[Swagger UI](http://localhost:8000/api/docs/) · [OpenAPI](http://localhost:8000/api/schema/)

В адресе каталога сохраняются категория, запрос, цены, наличие, скидки, сортировка и страница. Поиск и диапазон цен отправляются вместе через 300 мс после последнего изменения. При пустой выдаче поле suggestion содержит похожее название или null. Поле category_total содержит сумму цен по всем страницам выбранной категории с учётом фильтров.

Проверки из корня проекта с запущенным Django на порту 8000 и локальным Node.js 24

```bash
docker compose exec web python manage.py spectacular --validate --fail-on-warn --file /tmp/schema.yaml
cd frontend
npm ci
npm run api:types
npm run typecheck
npm run lint
npm test
npm run build
```

Сгенерированные типы хранятся в frontend/src/api/schema.d.ts. Тесты Vitest используют MSW и не требуют запущенного сервера.

## Авторизация и заказы в React

Маршруты /login и /register открывают формы входа и регистрации. Гостевая корзина /cart хранится в браузере. При входе /api/cart/merge/ учитывает текущие остатки, а интерфейс отображает изменения цен. Оформление доступно на /checkout, история заказов — на /orders. Для /manager/orders требуется право orders.change_order, для просмотра всех заказов — orders.view_order. Отмена менеджером требует комментария.

### Сессия

На HTTP по умолчанию используется учебный режим с JWT в localStorage. При внедрении скрипта в страницу оба токена можно прочитать. На HTTPS или при VITE_COOKIE_AUTH=true включается режим с короткоживущим access в памяти и refresh в cookie с атрибутами HttpOnly, Secure, SameSite=Strict и Path=/api/auth/. Для локальной проверки Secure используется localhost в Chromium. После изменения настройки в .env сервис frontend пересоздаётся командой `docker compose up -d --force-recreate frontend`.

HttpOnly препятствует чтению refresh из JavaScript. Скрипт на самой странице всё ещё может делать запросы. Браузер отправляет cookie автоматически, поэтому вход, обновление и выход проверяют CSRF-токен из заголовка X-CSRFToken. Его выдаёт GET /api/auth/csrf/. После выхода cookie удаляется. Уже выданные access действуют до своего срока истечения.

### Сквозная проверка

Playwright создаёт и подтверждает заказы. Для отдельной учебной базы после миграций, seed_catalog и setup_groups одноразовое создание двух пользователей выполняется из корня проекта в Bash. Пароль задаётся локально и передаётся тестам через окружение.

```bash
read -rs -p "Пароль тестовых пользователей: " E2E_PASSWORD
export E2E_PASSWORD
docker compose exec -T -e E2E_PASSWORD="$E2E_PASSWORD" web python manage.py shell -c '
import os
from django.contrib.auth.models import Group
from django.db import transaction
from accounts.models import User
with transaction.atomic():
    for role in ("buyer", "manager"):
        user = User.objects.create_user("lab9" + role, email=role + "@example.com", password=os.environ["E2E_PASSWORD"])
        if role == "manager":
            user.groups.add(Group.objects.get(name="Менеджеры магазина"))
'
cd frontend
npm ci
npx playwright install chromium
npm test
npm run e2e
unset E2E_PASSWORD
```

Переменные E2E_BUYER и E2E_MANAGER задают другие логины, E2E_BASE_URL задаёт адрес витрины. По умолчанию используется http://localhost:5173. Для установленного Chromium предусмотрена переменная CHROMIUM_PATH.

## Сборка и выпуск витрины

С версии 1.2.0 стенд использует два образа с одинаковым тегом APP_VERSION — shop-web и shop-nginx. Для нового клона команды раздела «Локальный стенд HTTPS» выполняются на выбранном теге. При обновлении существующего стенда APP_VERSION в .env.prod должна совпадать с версией исходного кода. Команда `prod up -d --build --wait` ожидает готовности nginx, который проверяет /healthz/ по HTTPS с локальным сертификатом. Сквозная проверка из frontend выполняется после готовности стенда командой `E2E_BASE_URL=https://localhost npm run e2e` с тестовыми пользователями базы стенда.

Переменная SUPPORT_PHONE в .env.prod задаёт телефон в подвале. При пересоздании nginx скрипт запуска формирует /config.js из цифр, пробелов, круглых скобок, дефиса и знака плюс. Файл отдаётся с no-store. Изменение номера не требует пересборки. В браузер передаются только публичные настройки.

Для анализа сборки в каталоге frontend выполняется `ANALYZE=1 npm run build`. Отчёты stats.html и stats.json остаются вне dist. Вход и оформление загружаются при наведении или фокусе на соответствующей ссылке. В формах используется Zod с jitless, политика CSP запрещает выполнение строк JavaScript.

### Откат на шаблоны Django и возврат

Команды выполняются из корня проекта при наличии ранее собранных образов. Функция prod определена в разделе запуска стенда.

```bash
git switch --detach v1.1.0
APP_VERSION=1.1.0 prod up -d --no-build --wait
curl --cacert nginx/certs/localhost.crt https://localhost/healthz/
git switch --detach v1.2.0
APP_VERSION=1.2.0 prod up -d --no-build --wait
curl --cacert nginx/certs/localhost.crt https://localhost/healthz/
```

В 1.1.0 используется nginx:1.29-alpine с конфигурацией из рабочего дерева. Compose версии 1.2.0 при подстановке старого номера потребует отсутствующий образ shop-nginx:1.1.0. Поэтому версия Compose и конфигурация nginx переключаются вместе с кодом. Данные в томах сохраняются.
