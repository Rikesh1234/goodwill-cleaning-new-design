// Booking form
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert(
    "✅ Thank you! Your request has been submitted. Our team will contact you soon."
  );
});

// Sticky/scroll interaction
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("nav-links");
const menuToggle = document.getElementById("menu-toggle");
const dropdowns = document.querySelectorAll(".dropdown");

// Set body offset
function setBodyOffset() {
  //   document.body.style.paddingTop = navbar.offsetHeight + "px";
}

setBodyOffset();
window.addEventListener("resize", setBodyOffset);

// Scroll logic
function onScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", onScroll);
onScroll();

// Mobile menu toggle logic
menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// Dropdown toggle logic for mobile (click event)
dropdowns.forEach((dropdown) => {
  const dropdownLink = dropdown.querySelector("a");
  dropdownLink.addEventListener("click", (event) => {
    // Prevent default behavior on mobile, but not on desktop
    if (window.innerWidth <= 768) {
      event.preventDefault();
      // Close other dropdowns
      dropdowns.forEach((otherDropdown) => {
        if (
          otherDropdown !== dropdown &&
          otherDropdown.classList.contains("active")
        ) {
          otherDropdown.classList.remove("active");
        }
      });
      dropdown.classList.toggle("active");
    }
  });
});
// Back to top button functionality
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.add("visible");
  } else {
    backToTopButton.classList.remove("visible");
  }
});

backToTopButton.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    if (this.getAttribute("href") === "#") return;

    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });

  const animatedItems = document.querySelectorAll(".animated-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // Stop observing once visible
        }
      });
    },
    {
      threshold: 0.5, // Adjust this value to control when the animation starts
    }
  );

  animatedItems.forEach((item) => {
    observer.observe(item);
  });

  // Initialize Swiper
  const swiper = new Swiper(".mySwiper", {
    loop: true,
    grabCursor: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: true,
    },
    
    breakpoints: {
      320: {
        slidesPerView: 1.5,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2.5,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3.5,
        spaceBetween: 40,
      },
    },
  });
});

  // Init Swiper (one slide at a time)
  const swiper = new Swiper('.ctc-swiper', {
    slidesPerView: 1,
    spaceBetween: 16,
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    pagination: { el: '.swiper-pagination', clickable: true },
    keyboard: { enabled: true }
  });

  // Elements
  const lightbox = document.getElementById('ctcLightbox');
  const lightboxImg = document.getElementById('ctcLightboxImg');
  const closeBtn = document.getElementById('ctcClose');
  const lbPrev = document.getElementById('ctcLbPrev');
  const lbNext = document.getElementById('ctcLbNext');

  // Open lightbox when an image is clicked
  document.querySelectorAll('.ctc-slide-img').forEach(img => {
    img.addEventListener('click', () => {
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      // ensure active slide is the one clicked
      const clickedSlide = img.closest('.swiper-slide');
      if (clickedSlide && clickedSlide.classList.contains('swiper-slide-duplicate')) {
        // If a duplicate (loop mode), jump to the real one first
        swiper.slideToLoop(clickedSlide.getAttribute('data-swiper-slide-index'));
      }
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
    });
  });

  // Keep lightbox image in sync when navigating while open
  function syncLightbox() {
    if (!lightbox.classList.contains('open')) return;
    const activeImg = document.querySelector('.ctc-swiper .swiper-slide-active .ctc-slide-img');
    if (activeImg) {
      lightboxImg.src = activeImg.src;
      lightboxImg.alt = activeImg.alt || '';
    }
  }
  swiper.on('slideChange', syncLightbox);

  // Lightbox controls
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox(); // click backdrop to close
  });

  // Lightbox next/prev buttons
  lbPrev.addEventListener('click', () => { swiper.slidePrev(); syncLightbox(); });
  lbNext.addEventListener('click', () => { swiper.slideNext(); syncLightbox(); });

  // Keyboard support while lightbox is open
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') { swiper.slideNext(); syncLightbox(); }
    if (e.key === 'ArrowLeft') { swiper.slidePrev(); syncLightbox(); }
  });
