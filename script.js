

/* =========================================
   MANUEL COFFEE WEBSITE
   Navigation, Animation, Gallery & Scroll
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // Enable animation styling only after JavaScript loads
  document.body.classList.add("js-ready");

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      nav.classList.toggle("open");

      if (nav.classList.contains("open")) {
        menuToggle.textContent = "✕";
      } else {
        menuToggle.textContent = "☰";
      }
    });

    // Close menu after clicking a page link
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
      });
    });
  }

  // BACK TO TOP BUTTON
  const backTop = document.getElementById("backTop");

  if (backTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        backTop.classList.add("show");
      } else {
        backTop.classList.remove("show");
      }
    });

    backTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // GALLERY LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");

  document.querySelectorAll(".gallery-item").forEach(function (item) {

    item.addEventListener("click", function () {

      const image = item.querySelector("img");

      if (!image || !lightbox || !lightboxImage) {
        return;
      }

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      lightbox.classList.add("open");
    });

  });

  // CLOSE GALLERY LIGHTBOX
  if (closeLightbox && lightbox) {
    closeLightbox.addEventListener("click", function () {
      lightbox.classList.remove("open");
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.classList.remove("open");
      }
    });
  }

  // ESCAPE KEY CLOSES LIGHTBOX
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox) {
      lightbox.classList.remove("open");
    }
  });

  // SMOOTH SCROLL FOR PAGE LINKS
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });

  // GALLERY IMAGE FALLBACK
  // Show a brown background if a photo is missing
  document.querySelectorAll(".gallery-item img").forEach(function (image) {

    image.addEventListener("error", function () {

      image.style.display = "none";

      const parent = image.closest(".gallery-item");

      if (parent) {
        parent.style.backgroundColor = "#754b32";
      }

    });

  });

  // MENU CARDS ANIMATION
  // Animation does not hide content if JavaScript fails
  const cards = document.querySelectorAll(
    ".menu-card, .service-card, .gallery-item"
  );

  cards.forEach(function (card, index) {

    card.style.animationDelay = (index * 0.08) + "s";

  });

  // ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll("#nav a");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {

          const sectionId = entry.target.id;

          navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + sectionId) {
              link.classList.add("active");
            }

          });

        }

      });

    }, {
      threshold: 0.3
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });

  }

  // CURRENT YEAR IN FOOTER (OPTIONAL)
  const year = new Date().getFullYear();

  document.querySelectorAll(".footer").forEach(function (footer) {

    const paragraph = footer.querySelector("p");

    if (paragraph && paragraph.textContent.includes("©")) {
      paragraph.textContent =
        "Made with warmth in Ghana. © " +
        year +
        " MANUEL COFFEE.";
    }

  });

  console.log("MANUEL COFFEE website loaded successfully!");

});
