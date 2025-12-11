document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  // Hamburger menu functionality
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav") && navMenu.classList.contains("active")) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });

  // Scroll animations dengan Intersection Observer untuk performa lebih baik
  function initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");

          // Tambahkan delay bertahap untuk elemen dalam grid/sidebar
          if (entry.target.classList.contains("thank-you-card")) {
            entry.target.style.transitionDelay = "0.2s";
          } else if (entry.target.classList.contains("signature-area")) {
            entry.target.style.transitionDelay = "0.4s";
          }
        }
      });
    }, observerOptions);

    // Observe semua elemen dengan class animate-on-scroll
    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    // Observe section titles
    document.querySelectorAll(".section-title").forEach((el) => {
      observer.observe(el);
    });
  }

  // Header hide/show on scroll
  let lastScrollTop = 0;
  const header = document.querySelector(".header");
  let isScrolling;

  function handleHeaderScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Clear our timeout throughout the scroll
    window.clearTimeout(isScrolling);

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scroll down - hide header
      header.classList.add("hidden");
    } else {
      // Scroll up - show header
      header.classList.remove("hidden");
    }

    lastScrollTop = scrollTop;

    // Set a timeout to run after scrolling ends
    isScrolling = setTimeout(function () {
      header.classList.remove("hidden");
    }, 1500);
  }

  // Image Slider Functionality
  function initializeSliders() {
    const sliders = document.querySelectorAll(".slider-container");

    sliders.forEach((slider, sliderIndex) => {
      const track = slider.querySelector(".slider-track");
      const slides = slider.querySelectorAll(".slide");
      const prevBtn = slider.querySelector(".prev-btn");
      const nextBtn = slider.querySelector(".next-btn");
      const dotsContainer = slider.querySelector(".slider-dots");

      let currentSlide = 0;
      const totalSlides = slides.length;

      // Create dots
      slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.classList.add("slider-dot");
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dot);
      });

      const dots = slider.querySelectorAll(".slider-dot");

      function updateSlider() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Update dots
        dots.forEach((dot, index) => {
          dot.classList.toggle("active", index === currentSlide);
        });
      }

      function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateSlider();
      }

      function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
      }

      function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
      }

      // Event listeners
      prevBtn.addEventListener("click", prevSlide);
      nextBtn.addEventListener("click", nextSlide);

      // Auto slide (optional)
      let slideInterval = setInterval(nextSlide, 5000);

      // Pause on hover
      slider.addEventListener("mouseenter", () => {
        clearInterval(slideInterval);
      });

      slider.addEventListener("mouseleave", () => {
        slideInterval = setInterval(nextSlide, 5000);
      });

      // Touch support for mobile
      let startX = 0;
      let endX = 0;

      track.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
      });

      track.addEventListener("touchend", (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
      });

      function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
          if (diff > 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
      }
    });
  }

  // Initialize animations
  initScrollAnimations();

  // Handle header scroll
  window.addEventListener("scroll", handleHeaderScroll);

  // Initialize sliders
  initializeSliders();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Add loading animation delay for better UX
  setTimeout(() => {
    // Trigger animations for elements already in view
    const elements = document.querySelectorAll(
      ".animate-on-scroll, .section-title"
    );
    const screenPosition = window.innerHeight / 1.3;

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;

      if (elementPosition < screenPosition) {
        element.classList.add("animated");
      }
    });
  }, 300);
});
