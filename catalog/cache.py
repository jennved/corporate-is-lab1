import logging
from uuid import uuid4

from django.core.cache import cache
from django.db import transaction
from redis.exceptions import RedisError

logger = logging.getLogger(__name__)
GENERATION = "catalog:generation"


def cached(key, load):
    try:
        version = cache.get_or_set(GENERATION, lambda: uuid4().hex, timeout=None)
        full_key = f"catalog:{version}:{key}"
        value = cache.get(full_key)
    except RedisError:
        logger.warning("Кэш каталога недоступен")
        return load()
    if value is None:
        value = load()
        try:
            cache.set(full_key, value, timeout=300)
        except RedisError:
            logger.warning("Не удалось сохранить данные каталога")
    return value


def invalidate(**kwargs):
    def reset():
        try:
            cache.delete(GENERATION)
        except RedisError:
            logger.warning("Не удалось сбросить кэш каталога")

    reset()
    if transaction.get_connection().in_atomic_block:
        transaction.on_commit(reset)
