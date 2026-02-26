from django.shortcuts import render
from .models import SliderItem


def index(request):
    # Получаем все слайды, отсортированные по полю order (через Meta в модели)
    slides = SliderItem.objects.all()
    return render(request, "slider/index.html", {"slides": slides})
