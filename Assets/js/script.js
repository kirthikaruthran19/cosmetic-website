document.addEventListener("DOMContentLoaded", () => {

  /* ================= ICON ================= */
  if (window.feather) feather.replace();

  /* ================= MENU ================= */
  (function () {
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const closeBtn = document.getElementById("closeBtn");

    if (!menuBtn || !sidebar || !overlay || !closeBtn) return;

    menuBtn.addEventListener("click", () => {
      sidebar.classList.remove("-translate-x-full");
      overlay.classList.remove("hidden");
    });

    function closeMenu() {
      sidebar.classList.add("-translate-x-full");
      overlay.classList.add("hidden");
    }

    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
  })();


  /* ================= PLACEHOLDER ================= */
  (function () {
    const input = document.getElementById("searchInput");
    if (!input) return;

    const placeholders = [
      "Search foundations...",
      "Search lipsticks...",
      "Search skincare...",
      "Search blush..."
    ];

    let i = 0;
    setInterval(() => {
      i = (i + 1) % placeholders.length;
      input.placeholder = placeholders[i];
    }, 2000);
  })();


  /* ================= MAIN CAROUSEL ================= */
  (function () {
    const carousel = document.getElementById("carousel");
    if (!carousel || carousel.children.length === 0) return;

    let slides = Array.from(carousel.children);

    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);

    carousel.appendChild(firstClone);
    carousel.insertBefore(lastClone, slides[0]);

    slides = Array.from(carousel.children);

    let index = 1;
    const total = slides.length;

    carousel.style.transform = `translateX(-100%)`;

    function next() {
      index++;
      carousel.style.transition = "transform 0.7s ease";
      carousel.style.transform = `translateX(-${index * 100}%)`;

      if (index === total - 1) {
        setTimeout(() => {
          carousel.style.transition = "none";
          index = 1;
          carousel.style.transform = `translateX(-100%)`;
        }, 700);
      }
    }

    function prev() {
      index--;
      carousel.style.transition = "transform 0.7s ease";
      carousel.style.transform = `translateX(-${index * 100}%)`;

      if (index === 0) {
        setTimeout(() => {
          carousel.style.transition = "none";
          index = total - 2;
          carousel.style.transform = `translateX(-${index * 100}%)`;
        }, 700);
      }
    }

    document.getElementById("nextBtn")?.addEventListener("click", next);
    document.getElementById("prevBtn")?.addEventListener("click", prev);

    setInterval(next, 3000);
  })();


  /* ================= DROPDOWN ================= */
  (function () {
    const shopBtn = document.getElementById("shopBtn");
    const dropdown = document.getElementById("dropdown");

    if (!shopBtn || !dropdown) return;

    shopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      dropdown.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (!shopBtn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.add("hidden");
      }
    });
  })();


  /* ================= CATEGORY TOGGLE ================= */
  (function () {
    const shopToggle = document.getElementById("shopToggle");
    const categoryMenu = document.getElementById("categoryMenu");
    const arrow = document.getElementById("arrow");

    if (!shopToggle || !categoryMenu || !arrow) return;

    shopToggle.addEventListener("click", () => {
      categoryMenu.classList.toggle("hidden");
      arrow.classList.toggle("rotate-180");
    });
  })();


  /* ================= NAVBAR SCROLL ================= */
  (function () {
    const header = document.querySelector("header");
    if (!header) return;

    window.addEventListener("scroll", () => {
      if (window.scrollY > 10) {
        header.classList.add("bg-white/70", "shadow-md");
        header.classList.remove("bg-white/20");
      } else {
        header.classList.add("bg-white/20");
        header.classList.remove("bg-white/70", "shadow-md");
      }
    });
  })();


  /* ================= IMAGE SWAP ================= */
  (function () {
    const img1 = document.getElementById("img1");
    const img2 = document.getElementById("img2");

    if (!img1 || !img2) return;

    let swapped = false;
    let interval;

    function start() {
      if (interval) return;

      interval = setInterval(() => {
        img1.classList.toggle("z-20");
        img2.classList.toggle("z-20");
        swapped = !swapped;
      }, 2000);
    }

    function stop() {
      clearInterval(interval);
      interval = null;
    }

    function check() {
      window.innerWidth >= 768 ? start() : stop();
    }

    check();
    window.addEventListener("resize", check);
  })();


  /* ================= SCROLL ANIMATION ================= */
  (function () {
    const elements = document.querySelectorAll(".fade-up");
    if (elements.length === 0) return;

    function reveal() {
      elements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
          el.classList.add("show");
        }
      });
    }

    window.addEventListener("scroll", reveal);
    reveal();
  })();


  /* ================= CATEGORY SLIDER ================= */
  (function () {
    const track = document.getElementById("track");
    if (!track) return;

    let index = 0;
    const total = track.children.length;

    function next() {
      index = (index + 1) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
    }

    function prev() {
      index = (index - 1 + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
    }

    document.getElementById("catNext")?.addEventListener("click", next);
    document.getElementById("catPrev")?.addEventListener("click", prev);
  })();


  /* ================= PRODUCT HOVER EFFECT ================= */
  (function () {
    const wraps = document.querySelectorAll(".img-wrap");

    wraps.forEach(wrap => {
      const img = wrap.querySelector(".product-img");

      wrap.addEventListener("mousemove", (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = -(y - rect.height / 2) / 15;
        const rotateY = (x - rect.width / 2) / 15;

        img.style.transform = `
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          scale(1.08)
        `;
      });

      wrap.addEventListener("mouseleave", () => {
        img.style.transform = "";
      });
    });
  })();


  /* ================= SIMPLE IMAGE SLIDER ================= */
  (function () {
    const slider = document.getElementById("slider");
    if (!slider) return;

    let index = 0;
    const total = slider.children.length;

    function show() {
      slider.style.transform = `translateX(-${index * 100}%)`;
    }

    function next() {
      index = (index + 1) % total;
      show();
    }

    function prev() {
      index = (index - 1 + total) % total;
      show();
    }

    document.getElementById("nextBtn2")?.addEventListener("click", next);
    document.getElementById("prevBtn2")?.addEventListener("click", prev);

    let auto = setInterval(next, 3000);

    slider.parentElement?.addEventListener("mouseenter", () => clearInterval(auto));
    slider.parentElement?.addEventListener("mouseleave", () => {
      auto = setInterval(next, 3000);
    });
  })();

});


/* ================= GLOBAL ================= */
function toggleHeart(el) {
  el.classList.toggle("heart-active");
}


/*contact section frequently question*/
(function () {
  const items = document.querySelectorAll(".faq-item");

  items.forEach(item => {
    const btn = item.querySelector("button");
    const content = item.querySelector(".faq-content");
    const icon = item.querySelector("svg");

    btn.addEventListener("click", () => {
      content.classList.toggle("hidden");
      icon.classList.toggle("rotate-180");
    });
  });
})();