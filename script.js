/* =============================================================
   BANDENG PRESTO PREMIUM — MAIN SCRIPT
   Berisi: sticky navbar, hamburger mobile menu, scroll reveal,
   gallery lightbox, dan active nav link saat scroll.
   ============================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- 1. STICKY / SOLID NAVBAR SAAT SCROLL ---------- */
  const navbar = document.getElementById("navbar");
  const heroSection = document.getElementById("home");

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  handleNavbarScroll();
  window.addEventListener("scroll", handleNavbarScroll);

  /* ---------- 2. HAMBURGER MENU (MOBILE) ---------- */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    navMenu.classList.toggle("open");
  });

  // Tutup menu mobile ketika salah satu link diklik
  document.querySelectorAll(".nav-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      navMenu.classList.remove("open");
    });
  });

  /* ---------- 3. ACTIVE LINK SAAT SCROLL (SCROLLSPY SEDERHANA) ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a");

  function handleScrollSpy() {
    let current = "";
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", handleScrollSpy);
  handleScrollSpy();

  /* ---------- 4. REVEAL ON SCROLL (INTERSECTION OBSERVER) ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---------- 5. GALLERY LIGHTBOX ---------- */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      const imgSrc = item.querySelector("img").getAttribute("src");
      const imgAlt = item.querySelector("img").getAttribute("alt");
      lightboxImg.setAttribute("src", imgSrc);
      lightboxImg.setAttribute("alt", imgAlt);
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------- 6. FORM CONTACT — DEMO HANDLER (TANPA BACKEND) ---------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // TODO: ganti dengan integrasi backend / email service sesuai kebutuhan.
      alert("Terima kasih! Pesan Anda telah diterima. Tim kami akan segera menghubungi Anda.");
      contactForm.reset();
    });
  }
});
