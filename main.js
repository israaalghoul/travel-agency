// swiper
const swiper = new Swiper(".mySwiper", {
  direction: "vertical",
  slidesPerView: 1,
  autoHeight: false,
  touchReleaseOnEdges: true,
  touchStartPreventDefault: false,
  loop: true,
  spaceBetween: 24,
  navigation: {
    nextEl: ".swiper-next",
    prevEl: ".swiper-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    type: "bullets",
    renderBullet: function (index, className) {
      return '<span class="' + className + '"></span>';
    }
  }
});

//mobile nav
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("navToggle");
  var collapse = document.getElementById("mainNav");

  if (!toggle || !collapse) return;

  function isOpen() {
    return collapse.classList.contains("open");
  }

  function setOpen(open) {
    collapse.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!isOpen());
  });

  // Close when clicking outside the menu
  document.addEventListener("click", function (e) {
    if (!collapse.contains(e.target) && !toggle.contains(e.target)) {
      setOpen(false);
    }
  });

  // Theme toggle (light/dark)
  var themeToggle = document.getElementById("themeToggle");
  var themeIcon = document.getElementById("themeIcon");

  function applyTheme(theme) {
    document.documentElement.classList.toggle("dark-theme", theme === "dark");
    if (themeIcon) {
      themeIcon.className =
        theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
    }
  }

  function getStoredTheme() {
    return localStorage.getItem("site-theme");
  }

  function initTheme() {
    var stored = getStoredTheme();
    if (stored) {
      applyTheme(stored);
      return;
    }
    // fallback
    var prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.classList.contains("dark-theme")
        ? "dark"
        : "light";
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("site-theme", next);
    });
  }

  initTheme();

  // Language toggle logic
  const translations = {
    en: {
      destinations: "Destinations",
      hotels: "Hotels",
      flights: "Flights",
      bookings: "Bookings",
      login: "Login",
      signup: "Sign up",
      language: "EN"
    },
    ar: {
      destinations: "الوجهات",
      hotels: "الفنادق",
      flights: "الرحلات",
      bookings: "الحجوزات",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      language: "AR"
    }
  };

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  // language btn
    const langBtn = document.querySelector('.language');
    if (langBtn) langBtn.textContent = translations[lang].language;
    // txt nav
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const keys = ['destinations', 'hotels', 'flights', 'bookings', 'login'];
    navLinks.forEach((link, i) => {
      link.textContent = translations[lang][keys[i]];
    });
  // signup btn
  const signupBtn = document.querySelector('.signup-btn');
    if (signupBtn) signupBtn.textContent = translations[lang].signup;
    // set in localstorage
    localStorage.setItem('site-lang', lang);
  }

  // language btn
  const langBtn = document.querySelector('.language');
  if (langBtn) {
    langBtn.addEventListener('click', function() {
      const current = document.documentElement.lang;
      const next = current === 'ar' ? 'en' : 'ar';
      setLanguage(next);
    });
  }

  const savedLang = localStorage.getItem('site-lang') || 'en';
  setLanguage(savedLang);
});
