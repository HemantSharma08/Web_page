document.addEventListener("DOMContentLoaded", function () {

    // -------------------------------
    // NAVBAR SCROLL EFFECT + YEAR SET
    // -------------------------------
    const navbar = document.querySelector(".main-navbar");

    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear(); // Auto-set footer year
    }

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");  // Glass effect on scroll
        } else {
            navbar.classList.remove("scrolled");
        }
    });

});
