// ===== 1. Mobile menu =====
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after choosing a link (mobile)
siteNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
});

// ===== 2. Highlight the nav link of the section being viewed =====
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".site-nav a");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach(function (section) { observer.observe(section); });
}

// ===== 3. Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 4. Contact form (DEMONSTRATION ONLY) =====
// This only checks the fields in the browser. Nothing is sent or stored.
// To make it real later, send the form data to a back end / database here.
const form = document.getElementById("contactForm");
const statusBox = document.getElementById("formStatus");

function setError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const message = form.elements["message"].value.trim();
  let valid = true;

  setError("nameError", "");
  setError("emailError", "");
  setError("messageError", "");
  statusBox.textContent = "";

  if (name === "") {
    setError("nameError", "Enter your name.");
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("emailError", "Enter a valid email address, like name@example.com.");
    valid = false;
  }
  if (message === "") {
    setError("messageError", "Enter a message.");
    valid = false;
  }

  if (valid) {
    statusBox.textContent =
      "Demo only: the form passed validation, but your message was not sent or saved because no database is connected yet.";
    form.reset();
  }
});
