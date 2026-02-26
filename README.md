# Django Slider Project (Test Task)

Веб-страница со слайдером, реализованная на **Django 5.2**, **Bootstrap 5** и **MySQL**. Проект включает в себя динамическое управление контентом через админ-панель с поддержкой Drag&Drop сортировки.

## 🛠 Стек технологий
- **Backend:** Python 3.12, Django 5.2
- **Database:** MySQL
- **Frontend:** Bootstrap 5, JQuery, Slick Slider, Fancybox 5
- **Packages:** `django-filer`, `django-admin-sortable2`, `easy-thumbnails`

## 🚀 Функционал
- **Синхронизированный слайдер:** Основное фото + лента миниатюр (Slick Slider Syncing).
- **Галерея:** По клику на большое фото открывается полноэкранный режим с возможностью листания (Fancybox).
- **Админка:** 
  - Управление слайдами на русском языке.
  - Загрузка изображений через `django-filer`.
  - Изменение порядка слайдов простым перетаскиванием (Drag&Drop).
  - Предпросмотр (thumbnail) в списке записей.

## 📦 Установка и запуск

### 1. Клонирование репозитория
```bash
git clone https://github.com
cd app
