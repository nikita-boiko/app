from django.db import models
from filer.fields.image import FilerImageField


class SliderItem(models.Model):
    title = models.CharField("Название", max_length=255)
    image = FilerImageField(
        verbose_name="Изображение",
        on_delete=models.CASCADE,
        related_name="slider_images",
    )
    order = models.PositiveIntegerField(default=0, editable=False, db_index=True)

    class Meta:
        verbose_name = "Элемент слайдера"
        verbose_name_plural = "Элементы слайдера"
        ordering = ["order"]

    def __str__(self):
        return self.title
