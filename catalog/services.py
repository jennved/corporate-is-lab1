import logging

from django.conf import settings
from django.core.mail import send_mail
from django.db import transaction
from django.utils import timezone

from .models import Product, StockSubscription

logger = logging.getLogger(__name__)


@transaction.atomic
def subscribe(product, email):
    locked = Product.objects.select_for_update().get(pk=product.pk)
    if locked.stock or not locked.is_active:
        return False
    StockSubscription.objects.get_or_create(
        product=locked, email=email.strip().lower(), sent_at__isnull=True
    )
    return True


def notify_subscribers(product_id):
    product = Product.objects.get(pk=product_id)
    if not product.is_active or not product.stock:
        return
    url = settings.SHOP_URL.rstrip("/") + product.get_absolute_url()
    for subscription in product.subscriptions.filter(sent_at__isnull=True):
        try:
            sent = send_mail(
                "Товар снова в наличии",
                f"{product.name} снова в наличии. Открыть карточку товара — {url}",
                None,
                [subscription.email],
            )
        except Exception:
            logger.exception("Ошибка отправки уведомления %s", subscription.pk)
            continue
        if sent:
            subscription.sent_at = timezone.now()
            subscription.save(update_fields=["sent_at"])
