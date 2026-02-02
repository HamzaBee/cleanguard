document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded - initializing slider");

  // Hero Slider Functionality
  let currentSlide = 0;
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const totalSlides = slides.length;
  let slideInterval;

  console.log(`Found ${totalSlides} slides and ${dots.length} dots`);

  if (!slides.length || !dots.length) {
    console.error("Slides or dots not found!");
    return;
  }

  function showSlide(index) {
    console.log(`Showing slide ${index}`);

    // Remove active class from all slides and dots
    slides.forEach((slide) => {
      slide.classList.remove("active");
    });

    dots.forEach((dot) => {
      dot.classList.remove("active");
    });

    // Add active class to current slide and dot
    slides[index].classList.add("active");
    dots[index].classList.add("active");

    console.log(`Slide ${index} is now active`);
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    console.log(`Next slide: ${currentSlide}`);
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    console.log(`Previous slide: ${currentSlide}`);
    showSlide(currentSlide);
  }

  function startSlideShow() {
    console.log("Starting slideshow - 5 second interval");
    slideInterval = setInterval(nextSlide, 5000); // Changed to 5 seconds for better viewing
  }

  function stopSlideShow() {
    console.log("Stopping slideshow");
    clearInterval(slideInterval);
  }

  // Initialize first slide
  showSlide(currentSlide);
  startSlideShow();

  // Arrow navigation
  const nextArrow = document.querySelector(".slider-arrow.next");
  const prevArrow = document.querySelector(".slider-arrow.prev");

  if (nextArrow) {
    nextArrow.addEventListener("click", (e) => {
      console.log("Next arrow clicked");
      e.preventDefault();
      e.stopPropagation();
      stopSlideShow();
      nextSlide();
      startSlideShow();
    });
  } else {
    console.error("Next arrow not found!");
  }

  if (prevArrow) {
    prevArrow.addEventListener("click", (e) => {
      console.log("Previous arrow clicked");
      e.preventDefault();
      e.stopPropagation();
      stopSlideShow();
      prevSlide();
      startSlideShow();
    });
  } else {
    console.error("Previous arrow not found!");
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", (e) => {
      console.log(`Dot ${index} clicked`);
      e.preventDefault();
      e.stopPropagation();
      stopSlideShow();
      currentSlide = index;
      showSlide(currentSlide);
      startSlideShow();
    });
  });

  // Pause slider on hover
  const heroSlider = document.querySelector(".hero-slider");
  if (heroSlider) {
    heroSlider.addEventListener("mouseenter", stopSlideShow);
    heroSlider.addEventListener("mouseleave", startSlideShow);
  }

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;

      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    });
  });

  // Header scroll effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (!header) return;

    if (window.pageYOffset > 100) {
      header.style.padding = "0.8rem 2rem";
      header.style.boxShadow = "0 4px 30px rgba(0,0,0,0.2)";
    } else {
      header.style.padding = "1.2rem 2rem";
      header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.15)";
    }
  });

  // Form submission
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = new FormData(this);
      const data = Object.fromEntries(formData);

      alert(
        "Merci pour votre demande ! Nous vous contactons dans les plus brefs délais.",
      );

      this.reset();
      console.log("Form submitted:", data);
    });
  }

  // Scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.2 },
  );

  document
    .querySelectorAll(".service-card, .feature-box, .step")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "all 0.6s ease";
      observer.observe(el);
    });

  console.log("All event listeners attached");
});
