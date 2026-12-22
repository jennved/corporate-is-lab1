import socket
from copy import deepcopy

from .base import *  # noqa: F403

DEBUG = True
ALLOWED_HOSTS = ["localhost", "127.0.0.1"]

INSTALLED_APPS = [*INSTALLED_APPS, "debug_toolbar"]
MIDDLEWARE = ["debug_toolbar.middleware.DebugToolbarMiddleware", *MIDDLEWARE]
INTERNAL_IPS = ["127.0.0.1"]
try:
    addresses = socket.gethostbyname_ex(socket.gethostname())[2]
except socket.gaierror:
    addresses = []
INTERNAL_IPS.extend(ip.rsplit(".", 1)[0] + ".1" for ip in addresses)


LOGGING = deepcopy(LOGGING)
LOGGING["loggers"]["django.db.backends"] = {
    "handlers": ["console"],
    "level": env("SQL_LOG_LEVEL", default="WARNING"),
    "propagate": False,
}
