document.addEventListener("DOMContentLoaded", () => {
  const media = document.querySelector("#game-media");
  if (!media) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Swiper показує різну кількість карток залежно від ширини вікна.
  if (typeof window.Swiper === "function") {
    const controls = media.querySelector(".media-controls");
    const toggle = media.querySelector(".media-autoplay");
    controls.hidden = false; // Елементи мають бути видимі під час ініціалізації.
    const slider = new window.Swiper(media.querySelector(".media-swiper"), {
      slidesPerView: 1,
      spaceBetween: 12,
      speed: reduceMotion ? 0 : 450,
      loop: true,
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 16 },
        1024: { slidesPerView: 3, spaceBetween: 20 }
      },
      autoplay: {
        enabled: !reduceMotion,
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      navigation: {
        prevEl: media.querySelector(".media-prev"),
        nextEl: media.querySelector(".media-next")
      },
      pagination: {
        el: media.querySelector(".media-pagination"),
        clickable: true
      },
      keyboard: { enabled: true, onlyInViewport: true },
      a11y: {
        prevSlideMessage: "Попередній слайд",
        nextSlideMessage: "Наступний слайд",
        paginationBulletMessage: "Перейти до слайда {{index}}",
        slideLabelMessage: "{{index}} з {{slidesLength}}"
      }
    });
    function renderAutoplay() {
      toggle.textContent = slider.autoplay.running
        ? "Зупинити автогортання" : "Запустити автогортання";
    }
    slider.on("autoplayStart", renderAutoplay);
    slider.on("autoplayStop", renderAutoplay);
    toggle.addEventListener("click", () => {
      if (slider.autoplay.running) slider.autoplay.stop();
      else slider.autoplay.start();
    });
    renderAutoplay();
  }

  // Спільне значення data-fancybox об’єднує фотографії в одну галерею.
  if (window.Fancybox && typeof window.Fancybox.bind === "function") {
    window.Fancybox.bind('[data-fancybox="game-night"]', {
      animated: !reduceMotion,
      Carousel: { transition: reduceMotion ? false : "fade" },
      Images: { zoom: !reduceMotion }
    });
  }
});
