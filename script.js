// ===== Navbar scroll effect =====
// Equivalent to: const [scrolled, setScrolled] = useState(false); useEffect(...)
const navbar = document.getElementById("navbar");

function handleNavScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", handleNavScroll);
handleNavScroll();

// ===== Scroll-reveal animations =====
// Equivalent to Framer Motion's `whileInView` / `viewport={{ once: true }}`
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target); // "once: true"
      }
    });
  },
  { threshold: 0.1, rootMargin: "-50px" }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Booking form =====
// Equivalent to the React useState(form)/handleSubmit logic.
// Note: this static version has no backend, so it just shows the
// "Request Received" confirmation locally instead of calling an API.
const bookingForm = document.getElementById("booking-form");
const bookingSuccess = document.getElementById("booking-success");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = bookingForm.name.value.trim();
  const email = bookingForm.email.value.trim();
  const concept = bookingForm.concept.value.trim();

  if (!name || !email || !concept) return;

  // Hook your real backend call in here, e.g.:
  // fetch("/api/bookings", { method: "POST", body: new FormData(bookingForm) })

  bookingForm.classList.add("hidden");
  bookingSuccess.classList.remove("hidden");
});