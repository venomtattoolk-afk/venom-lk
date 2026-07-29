// ===== Language translation (English / French) =====
const translations = {
  en: {
    "nav.ethos": "Ethos",
    "nav.ink": "Ink",
    "nav.disciplines": "Disciplines",
    "nav.architects": "Architects",
    "nav.book": "Book Session",
    "hero.eyebrow": "Sri Lanka's Underground Tattoo Culture",
    "hero.cta": "Surrender Your Skin",
    "hero.scroll": "Scroll",
    "about.heading": 'Not Gallery Decoration.<br /><span class="text-primary">Raw Power.</span>',
    "about.p1": "Venom Tattoo isn't for those who want safe, flash art. It's for people who want ink that commands attention. Born in the shadows of Sri Lanka's underground, we distill raw artistic energy into precise, permanent execution.",
    "about.p2": "We believe in dangerous elegance. Controlled, meticulous darkness. Every piece we craft is a testament to the fact that beautiful things can have a venomous edge.",
    "gallery.heading": 'The <span class="text-primary">Venom</span>',
    "gallery.sub": "Our portfolio. Visceral ink executed with lethal precision.",
    "gallery.book": "Book a piece",
    "gallery.item1.style": "Skull & Raven",
    "gallery.item1.title": "Black & Grey Realism",
    "gallery.item2.style": "Snake & Rose",
    "gallery.item2.title": "Fine Line",
    "gallery.item3.style": "Wolf Head",
    "gallery.item3.title": "Neo-Traditional",
    "gallery.item4.style": "Hannya Mask",
    "gallery.item4.title": "Japanese",
    "gallery.item5.style": "Gothic Window",
    "gallery.item5.title": "Black & Grey Realism",
    "gallery.item6.style": "Dagger & Heart",
    "gallery.item6.title": "Fine Line",
    "gallery.item7.style": "Spider Lily",
    "gallery.item7.title": "Dark Surrealism",
    "gallery.item8.style": "Geometric Mandala",
    "gallery.item8.title": "Blackwork",
    "services.heading": 'Our <span class="text-primary">Disciplines</span>',
    "service.1.title": "Custom Tattoos",
    "service.1.desc": "Bespoke designs tailored to your anatomy and vision. We do not copy.",
    "service.2.title": "Black & Grey Realism",
    "service.2.desc": "Photorealistic textures, deep shadows, and masterful gradients.",
    "service.3.title": "Fine Line",
    "service.3.desc": "Micro-realism and elegant precision. Sharp, flawless, minimal.",
    "service.4.title": "Neo-Traditional",
    "service.4.desc": "Bold lines, solid black, and deep blood-red accents.",
    "service.5.title": "Japanese Style",
    "service.5.desc": "Classic motifs with a high-contrast, modern dark edge.",
    "service.6.title": "Tattoo Touch-ups",
    "service.6.desc": "Breathing venom back into old, faded, or poorly executed ink.",
    "service.7.title": "Piercing",
    "service.7.desc": "Surgical precision. Titanium hardware. Perfect placement.",
    "artists.heading": 'The <span class="text-primary">Architects</span>',
    "artists.sub": "The hands behind the venom. Masters of their craft, forging permanent art in blood and black ink.",
    "artist.kael.role": "Founder & Lead Artist",
    "artist.nia.role": "Resident Artist",
    "artists.specialty.label": "Specialty",
    "artist.kael.specialty": "Black & Grey Realism, Blackwork",
    "artist.nia.specialty": "Fine Line, Dark Surrealism",
    "testimonials.heading": 'Blood <span class="text-white">&</span> Ink',
    "testimonial.1": "Kael understood exactly what I wanted before I even finished explaining it. The realism work on my forearm is beyond anything I imagined.",
    "testimonial.2": "The studio itself sets the tone the moment you walk in. Dark, precise, professional. Nia's fine line work healed perfectly.",
    "testimonial.3": "Sri Lanka's best-kept secret. I've traveled for tattoos before, but Venom is on another level entirely.",
    "booking.heading": 'Claim Your <span class="text-primary">Needle</span>',
    "booking.sub": "Sessions are limited. We review every request. If your concept aligns with our dark aesthetic, we will contact you to solidify the details.",
    "form.name": "Full Name",
    "form.email": "Email Address",
    "form.phone": "WhatsApp / Phone Number",
    "form.artist": "Preferred Artist",
    "form.artist.any": "Any Artist",
    "form.date": "Preferred Date (Approx)",
    "form.concept": "Tattoo Concept / Placement",
    "form.concept.placeholder": "Describe your vision in detail...",
    "form.submit": "Submit Request",
    "success.title": "Request Received",
    "success.text": "The venom is in your veins now. We will review your concept and reach out within 48 hours.",
    "footer.tagline": "Sri Lanka's Darkest Ink",
    "footer.rights": "Venom Tattoo Studio. All rights reserved.",
    "footer.design": "Design by John Penayah",
  },
  fr: {
    "nav.ethos": "Éthique",
    "nav.ink": "Encre",
    "nav.disciplines": "Disciplines",
    "nav.architects": "Architectes",
    "nav.book": "Réserver",
    "hero.eyebrow": "La Culture Tatouage Underground du Sri Lanka",
    "hero.cta": "Offrez Votre Peau",
    "hero.scroll": "Défiler",
    "about.heading": 'Pas De La Décoration.<br /><span class="text-primary">Puissance Brute.</span>',
    "about.p1": "Venom Tattoo n'est pas fait pour ceux qui veulent un art sûr et sans risque. C'est pour les gens qui veulent une encre qui impose le respect. Né dans l'ombre du milieu underground du Sri Lanka, nous distillons une énergie artistique brute en une exécution précise et permanente.",
    "about.p2": "Nous croyons en une élégance dangereuse. Une obscurité contrôlée et méticuleuse. Chaque pièce que nous créons témoigne du fait que les belles choses peuvent avoir un côté venimeux.",
    "gallery.heading": 'Le <span class="text-primary">Venin</span>',
    "gallery.sub": "Notre portfolio. Une encre viscérale exécutée avec une précision mortelle.",
    "gallery.book": "Réserver une pièce",
    "gallery.item1.style": "Crâne et Corbeau",
    "gallery.item1.title": "Réalisme Noir et Gris",
    "gallery.item2.style": "Serpent et Rose",
    "gallery.item2.title": "Ligne Fine",
    "gallery.item3.style": "Tête de Loup",
    "gallery.item3.title": "Néo-Traditionnel",
    "gallery.item4.style": "Masque Hannya",
    "gallery.item4.title": "Japonais",
    "gallery.item5.style": "Fenêtre Gothique",
    "gallery.item5.title": "Réalisme Noir et Gris",
    "gallery.item6.style": "Dague et Cœur",
    "gallery.item6.title": "Ligne Fine",
    "gallery.item7.style": "Lys Araignée",
    "gallery.item7.title": "Surréalisme Sombre",
    "gallery.item8.style": "Mandala Géométrique",
    "gallery.item8.title": "Blackwork",
    "services.heading": 'Nos <span class="text-primary">Disciplines</span>',
    "service.1.title": "Tatouages Personnalisés",
    "service.1.desc": "Des designs sur mesure adaptés à votre anatomie et à votre vision. Nous ne copions pas.",
    "service.2.title": "Réalisme Noir et Gris",
    "service.2.desc": "Textures photoréalistes, ombres profondes et dégradés magistraux.",
    "service.3.title": "Ligne Fine",
    "service.3.desc": "Micro-réalisme et précision élégante. Net, impeccable, minimal.",
    "service.4.title": "Néo-Traditionnel",
    "service.4.desc": "Lignes audacieuses, noir plein et accents rouge sang profonds.",
    "service.5.title": "Style Japonais",
    "service.5.desc": "Motifs classiques avec un contraste élevé et une touche sombre moderne.",
    "service.6.title": "Retouches de Tatouage",
    "service.6.desc": "Redonner vie à une encre ancienne, fanée ou mal exécutée.",
    "service.7.title": "Piercing",
    "service.7.desc": "Précision chirurgicale. Matériel en titane. Placement parfait.",
    "artists.heading": 'Les <span class="text-primary">Architectes</span>',
    "artists.sub": "Les mains derrière le venin. Maîtres de leur art, forgeant un art permanent dans le sang et l'encre noire.",
    "artist.kael.role": "Fondateur et Artiste Principal",
    "artist.nia.role": "Artiste Résidente",
    "artists.specialty.label": "Spécialité",
    "artist.kael.specialty": "Réalisme Noir et Gris, Blackwork",
    "artist.nia.specialty": "Ligne Fine, Surréalisme Sombre",
    "testimonials.heading": 'Sang <span class="text-white">&</span> Encre',
    "testimonial.1": "Kael a compris exactement ce que je voulais avant même que j'aie fini de l'expliquer. Le travail de réalisme sur mon avant-bras dépasse tout ce que j'avais imaginé.",
    "testimonial.2": "Le studio lui-même donne le ton dès qu'on y entre. Sombre, précis, professionnel. Le travail en ligne fine de Nia a parfaitement cicatrisé.",
    "testimonial.3": "Le secret le mieux gardé du Sri Lanka. J'ai déjà voyagé pour des tatouages, mais Venom est à un tout autre niveau.",
    "booking.heading": 'Réclamez Votre <span class="text-primary">Aiguille</span>',
    "booking.sub": "Les séances sont limitées. Nous examinons chaque demande. Si votre concept correspond à notre esthétique sombre, nous vous contacterons pour finaliser les détails.",
    "form.name": "Nom Complet",
    "form.email": "Adresse Email",
    "form.phone": "WhatsApp / Numéro de Téléphone",
    "form.artist": "Artiste Préféré",
    "form.artist.any": "N'importe Quel Artiste",
    "form.date": "Date Préférée (Approx)",
    "form.concept": "Concept de Tatouage / Emplacement",
    "form.concept.placeholder": "Décrivez votre vision en détail...",
    "form.submit": "Envoyer la Demande",
    "success.title": "Demande Reçue",
    "success.text": "Le venin coule maintenant dans vos veines. Nous examinerons votre concept et vous contacterons sous 48 heures.",
    "footer.tagline": "L'Encre la Plus Sombre du Sri Lanka",
    "footer.rights": "Venom Tattoo Studio. Tous droits réservés.",
    "footer.design": "Conçu par John Penayah",
  },
};

function applyLanguage(lang) {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-option").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-lang") === lang);
  });
  localStorage.setItem("venom_lang", lang);
}

const langToggle = document.getElementById("lang-toggle");
const savedLang = localStorage.getItem("venom_lang") || "en";
applyLanguage(savedLang);

langToggle.addEventListener("click", () => {
  const current = localStorage.getItem("venom_lang") || "en";
  applyLanguage(current === "en" ? "fr" : "en");
});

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
