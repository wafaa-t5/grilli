'use strict';

/* =========================
   Helper Function
========================= */
const addEventOnElements = function (elements, eventType, callback) {
  if (!elements) return;
  for (let i = 0; i < elements.length; i++) {
    elements[i].addEventListener(eventType, callback);
  }
};

const preloader = document.querySelector("[data-preload]");

if (preloader) {
  window.addEventListener("load", function () {
    preloader.classList.add("loaded");
    document.body.classList.add("loaded");
  });
}

/* =========================
   NAVBAR TOGGLE
========================= */
const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  if (!navbar) return;
  navbar.classList.toggle("active");
  overlay?.classList.toggle("active");
  document.body.classList.toggle("nav-active");
};

addEventOnElements(navTogglers, "click", toggleNavbar);

/* =========================
   HEADER SCROLL EFFECT
========================= */
const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header?.classList.add("active");
    backTopBtn?.classList.add("active");
  } else {
    header?.classList.remove("active");
    backTopBtn?.classList.remove("active");
  }
});

/* =========================
   HERO SLIDER (SAFE MULTI-PAGE)
========================= */
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");

if (heroSliderItems.length > 0) {

  let currentSlidePos = 0;
  let lastActiveSliderItem = heroSliderItems[0];

  const updateSliderPos = function () {
    lastActiveSliderItem.classList.remove("active");
    heroSliderItems[currentSlidePos].classList.add("active");
    lastActiveSliderItem = heroSliderItems[currentSlidePos];
  };

  const slideNext = function () {
    if (currentSlidePos >= heroSliderItems.length - 1) {
      currentSlidePos = 0;
    } else {
      currentSlidePos++;
    }
    updateSliderPos();
  };

  const slidePrev = function () {
    if (currentSlidePos <= 0) {
      currentSlidePos = heroSliderItems.length - 1;
    } else {
      currentSlidePos--;
    }
    updateSliderPos();
  };

  heroSliderNextBtn?.addEventListener("click", slideNext);
  heroSliderPrevBtn?.addEventListener("click", slidePrev);

  /* AUTO SLIDE */
  let autoSlideInterval;

  const autoSlide = function () {
    autoSlideInterval = setInterval(slideNext, 7000);
  };

  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseover", function () {
    clearInterval(autoSlideInterval);
  });

  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseout", autoSlide);

  window.addEventListener("load", autoSlide);
}

/* =========================
   PARALLAX (SAFE)
========================= */
const parallaxItems = document.querySelectorAll("[data-parallax-item]");

if (parallaxItems.length > 0) {

  window.addEventListener("mousemove", function (event) {

    let x = (event.clientX / window.innerWidth * 10) - 5;
    let y = (event.clientY / window.innerHeight * 10) - 5;

    x = -x;
    y = -y;

    for (let i = 0; i < parallaxItems.length; i++) {
      let speed = Number(parallaxItems[i].dataset.parallaxSpeed);
      parallaxItems[i].style.transform =
        `translate3d(${x * speed}px, ${y * speed}px, 0px)`;
    }

  });

}