$(document).ready(function () {
    // 1. Инициализация основного (большого) слайдера
    $('.slider-main').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true, // Включите, если в Figma есть стрелки
        fade: true,   // Плавный переход вместо прокрутки
        asNavFor: '.slider-nav', // Связь с навигацией
        // Кастомные стрелки из Bootstrap Icons или макета (опционально)
        prevArrow: '<button type="button" class="slick-prev btn btn-dark shadow-sm">←</button>',
        nextArrow: '<button type="button" class="slick-next btn btn-dark shadow-sm">→</button>'
    });

    // 2. Инициализация нижнего слайдера (превью)
    $('.slider-nav').slick({
        slidesToShow: 4,      // Количество миниатюр (проверьте по Figma)
        slidesToScroll: 1,
        asNavFor: '.slider-main',
        dots: false,
        centerMode: true,     // Активное фото по центру
        focusOnSelect: true,  // Клик по миниатюре меняет большое фото
        infinite: true,
        responsive: [         // Адаптив под Bootstrap сетку
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    });

    // 3. Настройка Fancybox (Галерея на весь экран)
    // Группирует все ссылки с data-fancybox="gallery" в одну листаемую галерею
    Fancybox.bind("[data-fancybox='gallery']", {
        loop: true,           // Зацикливание галереи
        animationEffect: "fade",
        buttons: [
            "zoom",
            "slideShow",
            "fullScreen",
            "close"
        ],
    });
});
