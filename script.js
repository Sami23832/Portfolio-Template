// ===== MOBILE MENU =====
function toggleMenu() {
  const nav = document.getElementById("nav");
  nav.classList.toggle("active");
}

// Close menu on nav link click
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("active");
  });
});

// ===== THEME TOGGLE =====
function toggleTheme() {
  const isLight = document.body.classList.toggle("light-mode");
  document.getElementById("theme-icon").className = isLight ? "fas fa-sun" : "fas fa-moon";
  localStorage.setItem("theme", isLight ? "light" : "dark");
}

// Restore saved theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  document.getElementById("theme-icon").className = "fas fa-sun";
}

// ===== TYPEWRITER =====
const roles = ["Frontend Developer", "UI Designer", "Web Creator"];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById("typed");

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = isDeleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length + 1) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

type();

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

// ===== CONTACT FORM FEEDBACK =====
document.getElementById("contact-form")?.addEventListener("submit", function (e) {
  const btn = this.querySelector("button[type=submit]");
  btn.textContent = "Sending...";
  btn.disabled = true;
});
