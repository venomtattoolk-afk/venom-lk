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
// Sends the booking straight to your Google Apps Script Web App, which
// appends it as a new row in your Google Sheet.
//
// SETUP: paste the /exec URL you got after deploying apps-script.gs below.
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwgtLZ3qFnMyTdkqHS2R_BuWF7qa5ZXXzMoxcmE_eWBVXquOV5lb3US6auAMFjFSC2aUA/exec";

const bookingForm = document.getElementById("booking-form");
const bookingSuccess = document.getElementById("booking-success");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = bookingForm.name.value.trim();
  const email = bookingForm.email.value.trim();
  const phone = bookingForm.phone ? bookingForm.phone.value.trim() : "";
  const concept = bookingForm.concept.value.trim();

  if (!name || !email || !concept) return;

  const payload = {
    name,
    email,
    phone,
    preferredArtist: bookingForm.preferredArtist.value,
    preferredDate: bookingForm.preferredDate.value,
    concept,
  };

  const submitBtn = bookingForm.querySelector(".submit-btn-text");
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Sending...";

  fetch(SCRIPT_URL, {
    method: "POST",
    // Apps Script web apps don't support custom headers/CORS preflight,
    // so we send as plain text and JSON.parse it on the other side.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  })
    .then(() => {
      bookingForm.classList.add("hidden");
      bookingSuccess.classList.remove("hidden");
    })
    .catch(() => {
      submitBtn.textContent = originalText;
      alert("Something went wrong sending your request. Please try again.");
    });
});