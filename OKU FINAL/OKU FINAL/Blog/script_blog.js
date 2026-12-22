
document.addEventListener("DOMContentLoaded", function () {


  
  /* GRAB ELEMENTS FROM THE DOM - w3schools reference: https://www.w3schools.com/jsref/met_document_queryselector.asp*/

  const header  = document.querySelector(".main-header");
  const toggle  = document.querySelector(".menu-toggle");
  const overlay = document.querySelector(".nav-overlay");

  const track   = document.querySelector(".carousel-track");
  const  cards   = document.querySelectorAll(".card");
  const btnPrev = document.querySelector(".carousel-btn--prev");
  const btnNext = document.querySelector(".carousel-btn--next");


  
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

  
  /* SCROLL REVEAL ANIMATION - MDN reference: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API*/
  

  var reveals = document.querySelectorAll(".reveal");

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(function (el) {
    revealObserver.observe(el);
  });


  /*Carousel - from w3schools slider: https://www.w3schools.com/howto/howto_js_slideshow.asp*/
  

  var current = 0;             
  var total   = cards.length; 

  function goTo(index) {

  
    if (index < 0)      index = total - 1;
    if (index >= total) index = 0;

    current = index;

    
    track.style.transform = "translateX(-" + (current * 100) + "%)";
  }

//* Scroll arrows */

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
