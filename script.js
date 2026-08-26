// TYPED TEXT
const titles = ["Web Developer", "Backend Engineer", "Software Engineer", "PHP Developer", "Python Dev"];
let ti = 0, ci = 0, del = false;
const el = document.getElementById("typedText");
function type() {
  const cur = titles[ti];
  el.textContent = del ? cur.substring(0, ci--) : cur.substring(0, ci++);
  let spd = del ? 55 : 95;
  if (!del && ci === cur.length + 1) { spd = 2000; del = true; }
  else if (del && ci === 0) { del = false; ti = (ti + 1) % titles.length; spd = 400; }
  setTimeout(type, spd);
}
type();

// NAVBAR
const navbar = document.getElementById("navbar");
const scrollTopBtn = document.getElementById("scrollTop");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
  scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
  highlightNav();
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// HAMBURGER
const burger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ACTIVE NAV
function highlightNav() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a");
  let current = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  links.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === "#" + current) a.classList.add("active");
  });
}

// INTERSECTION OBSERVER
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      e.target.querySelectorAll(".skill-fill").forEach(b => { b.style.width = b.dataset.width + "%"; });
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach(el => obs.observe(el));

// Skill bars for sections
document.querySelectorAll(".section").forEach(sec => {
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.querySelectorAll(".skill-fill").forEach(b => { b.style.width = b.dataset.width + "%"; });
    });
  }, { threshold: 0.15 }).observe(sec);
});
