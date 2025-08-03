document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message submitted! I’ll get back to you soon.");
});
// Highlight nav item on scroll (optional feature)
const navLinks = document.querySelectorAll("nav ul li a");
window.addEventListener("scroll", () => {
  const fromTop = window.scrollY + 100;
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
