// ===== ACTIVE NAV LINK ON CLICK =====
const navLinks = document.querySelectorAll(".nav-links li a");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    // Remove active from ALL links
    navLinks.forEach((l) => l.classList.remove("active"));
    // Add active ONLY to the clicked link
    this.classList.add("active");
  });
});
