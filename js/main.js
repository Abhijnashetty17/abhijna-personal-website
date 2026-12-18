document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Native browser printing works without jQuery or any external library.
  ["printResume", "printBio"].forEach(function (buttonId) {
    const printButton = document.getElementById(buttonId);
    if (printButton) {
      printButton.addEventListener("click", function () {
        window.print();
      });
    }
  });

  // Keep the home-page card reveal optional and independent of printing.
  document.querySelectorAll(".info-card").forEach(function (card, index) {
    card.style.opacity = "0";
    card.style.transition = "opacity 450ms ease";
    window.setTimeout(function () {
      card.style.opacity = "1";
    }, index * 120);
  });
});
