document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  // Header shadow on scroll
  function onScroll() {
    if (window.scrollY > 8) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav toggle
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  }

  // Dropdown toggles (mobile: tap to expand; desktop: hover handled in CSS)
  document.querySelectorAll(".nav-list > li.has-dropdown > .nav-link").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (window.innerWidth <= 760) {
        e.preventDefault();
        var parent = link.parentElement;
        var wasOpen = parent.classList.contains("dropdown-open");
        document.querySelectorAll(".nav-list > li.dropdown-open").forEach(function (li) {
          li.classList.remove("dropdown-open");
        });
        if (!wasOpen) parent.classList.add("dropdown-open");
      }
    });
  });

  // Close mobile nav when a plain link is clicked
  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.innerWidth <= 760 && !a.parentElement.classList.contains("has-dropdown")) {
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      }
    });
  });

  // Mark active nav item based on current path
  var path = window.location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".nav-list a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href) return;
    var normalized = href.replace(/index\.html$/, "");
    if (normalized !== "/" && path.indexOf(normalized) === 0) {
      var li = a.closest("li");
      if (li) {
        var top = li.closest(".nav-list > li") || li;
        top.classList.add("active");
      }
    }
  });

  // Contact / newsletter forms: simple client-side confirmation (no backend wired yet)
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = form.parentElement.querySelector(".form-success");
      form.reset();
      form.style.display = "none";
      if (success) success.classList.add("is-visible");
    });
  });
});
