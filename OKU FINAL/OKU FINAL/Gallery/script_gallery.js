

document.addEventListener("DOMContentLoaded", () => {


  /* DOM*/
  const header  = document.querySelector(".main-header");
  const toggle  = document.querySelector(".menu-toggle");
  const overlay = document.querySelector(".nav-overlay");
  const track   = document.querySelector(".film-track");
  const fill    = document.querySelector(".progress-fill");
  const btnNext = document.querySelector(".carousel-btn--next");
  const btnPrev = document.querySelector(".carousel-btn--prev");


  /*DEVICE ADAPTATION*/

  function isDesktop() {
    return window.innerWidth >= 900;
  }


  /* MOBILE NAV - referenced: https://www.w3schools.com/howto/howto_js_sidenav.asp*/

  function openNav() {
    header.classList.add("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
  }

  function closeNav() {
    header.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  // burger button toggles the nav
  if (toggle) {
    toggle.addEventListener("click", () => {
      if (header.classList.contains("nav-open")) {
        closeNav();
      } else {
        openNav();
      }
    });
  }

  
  if (overlay) {
    overlay.addEventListener("click", closeNav);
  }


  /* STICKY HEADER - referenced: https://www.w3schools.com/howto/howto_js_sticky_header.asp*/

  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 60);
    }
  }, { passive: true });


  /*  FILM STRIP LOGIC */

  // stop here if there is no film track on this page
  if (!track) return;

  let current = 0;
  const frames = Array.from(track.querySelectorAll(".frame"));


  /* For specific slide */

  function goTo(index) {
    // clamp so we don't go out of bounds
    if (index < 0) index = 0;
    if (index > frames.length - 1) index = frames.length - 1;

    current = index;

    if (isDesktop()) {
      //  foresktop to scroll the track horizontally to that frame
      const frame = frames[current];
      if (frame) {
        track.scrollTo({ left: frame.offsetLeft, behavior: "smooth" });
      }
    } else {
      // for mobile, scroll the page vertically to the frame
      const frame = frames[current];
      if (frame) {
        frame.scrollIntoView({ behavior: "smooth" });
      }
    }
  }


  /* PROGRESS BAR  - referenced: progress bar width trick from css-tricks.com*/

  function updateProgress() {
    if (!fill || !isDesktop()) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max > 0) {
      fill.style.width = (track.scrollLeft / max) * 100 + "%";
    } else {
      fill.style.width = "0%";
    }
  }

  track.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);


  /* Scroll arrows */

  if (btnNext) {
    btnNext.addEventListener("click", () => goTo(current + 1));
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => goTo(current - 1));
  }


  /* Mobile touch swipe  — mobile left/right swipe to change frames - referenced: https://www.w3schools.com/howto/howto_js_detect_swipe.asp*/

  let touchStartX = 0;

  track.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff >  50) goTo(current + 1);  
    if (diff < -50) goTo(current - 1);  
  }, { passive: true });


}); 
