'use strict';

/* =========================================================
   DATA
========================================================= */
const stats = [
  { num: "10+", label: "Years Experience" },
  { num: "50+", label: "Expert Trainers" },
  { num: "3200+", label: "Happy Members" },
  { num: "120+", label: "Weekly Classes" }
];

const trainers = [
  { id: 1, name: "Marcus Reed", role: "Strength Coach", image: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=500&q=80" },
  { id: 2, name: "Elena Cruz", role: "HIIT Specialist", image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=500&q=80" },
  { id: 3, name: "Jordan Blake", role: "Boxing Coach", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=500&q=80" },
  { id: 4, name: "Sofia Martins", role: "Yoga & Recovery", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80" }
];

const classes = [
  { id: 1, name: "Power Lifting", category: "Strength", duration: "60 min", level: "All Levels", description: "Build raw strength with barbell fundamentals — squat, bench, and deadlift under expert supervision.", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "HIIT Circuit", category: "Cardio", duration: "45 min", level: "Intermediate", description: "High-intensity interval training to torch calories and boost your cardiovascular endurance fast.", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Boxing Fundamentals", category: "Combat", duration: "50 min", level: "Beginner", description: "Learn proper boxing technique, footwork, and combinations in a high-energy group setting.", image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Yoga Flow", category: "Recovery", duration: "60 min", level: "All Levels", description: "Restore flexibility and calm the mind with a guided flow sequence designed for active recovery.", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Kettlebell Strength", category: "Strength", duration: "45 min", level: "Intermediate", description: "Full-body kettlebell training that builds functional strength and explosive power.", image: "https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Spin & Burn", category: "Cardio", duration: "40 min", level: "All Levels", description: "High-energy indoor cycling set to music, designed to maximize calorie burn.", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "Muay Thai", category: "Combat", duration: "55 min", level: "Intermediate", description: "The art of eight limbs — strikes, clinches, and conditioning drills from certified fight coaches.", image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "Mobility & Stretch", category: "Recovery", duration: "30 min", level: "All Levels", description: "Targeted mobility work to improve range of motion and prevent injury between hard sessions.", image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=700&q=80" },
  { id: 9, name: "Olympic Lifting", category: "Strength", duration: "60 min", level: "Advanced", description: "Master the snatch and clean & jerk with technical coaching from competitive lifters.", image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=700&q=80" }
];

const pricingPlans = [
  {
    id: 1, name: "Basic", price: "29", period: "per month", featured: false,
    features: [
      { text: "Gym floor access", enabled: true },
      { text: "2 group classes / week", enabled: true },
      { text: "Locker room access", enabled: true },
      { text: "Personal trainer sessions", enabled: false },
      { text: "Nutrition plan", enabled: false }
    ]
  },
  {
    id: 2, name: "Pro", price: "59", period: "per month", featured: true, badge: "Most Popular",
    features: [
      { text: "Full gym floor access", enabled: true },
      { text: "Unlimited group classes", enabled: true },
      { text: "Locker room access", enabled: true },
      { text: "2 personal trainer sessions", enabled: true },
      { text: "Nutrition plan", enabled: false }
    ]
  },
  {
    id: 3, name: "Elite", price: "99", period: "per month", featured: false,
    features: [
      { text: "Full gym floor access", enabled: true },
      { text: "Unlimited group classes", enabled: true },
      { text: "Locker room access", enabled: true },
      { text: "Unlimited trainer sessions", enabled: true },
      { text: "Personalized nutrition plan", enabled: true }
    ]
  }
];

const testimonials = [
  { id: 1, name: "David Chen", role: "Member since 2022", quote: "FitnessHUB completely changed how I approach training. The coaches actually care about your progress, not just your membership fee.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
  { id: 2, name: "Amara Johnson", role: "Member since 2021", quote: "I've tried a lot of gyms — this is the first one where I actually look forward to my workouts. The community keeps me accountable.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" },
  { id: 3, name: "Ryan Coleman", role: "Member since 2023", quote: "Lost 18kg in 8 months with the Pro plan. The trainers built a program around my schedule and it actually worked.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" }
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80", alt: "Group workout session with battle ropes", size: "wide" },
  { src: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=500&q=80", alt: "Trainer coaching a client", size: "tall" },
  { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=500&q=80", alt: "Spin class in session", size: "" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=500&q=80", alt: "Athlete training with ropes", size: "" },
  { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=500&q=80", alt: "Gym interior with weights", size: "tall" },
  { src: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=500&q=80", alt: "Boxing training session", size: "" },
  { src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=500&q=80", alt: "Yoga and recovery session", size: "" }
];

/* =========================================================
   STATE
========================================================= */
const state = {
  filter: "All",
  testimonialIndex: 0
};

/* =========================================================
   RENDER: STATS
========================================================= */
function renderStats() {
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = stats.map(s => `
    <div class="stat-item">
      <span class="stat-item__num">${s.num}</span>
      <span class="stat-item__label">${s.label}</span>
    </div>
  `).join("");
}

/* =========================================================
   RENDER: TRAINERS
========================================================= */
function renderTrainers() {
  const grid = document.getElementById("trainersGrid");
  grid.innerHTML = trainers.map(t => `
    <article class="trainer-card reveal in-view">
      <div class="trainer-card__media">
        <img src="${t.image}" alt="${t.name} — ${t.role}" loading="lazy">
        <div class="trainer-card__social">
          <a href="#" aria-label="${t.name} on Instagram" data-action="social-link"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="${t.name} on Facebook" data-action="social-link"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" aria-label="${t.name} on Twitter" data-action="social-link"><i class="fa-brands fa-twitter"></i></a>
        </div>
      </div>
      <div class="trainer-card__body">
        <h3 class="trainer-card__name">${t.name}</h3>
        <span class="trainer-card__role">${t.role}</span>
      </div>
    </article>
  `).join("");
  observeReveal();
}

/* =========================================================
   RENDER: CLASSES
========================================================= */
function getFilteredClasses() {
  if (state.filter === "All") return classes;
  return classes.filter(c => c.category === state.filter);
}

function renderClasses() {
  const grid = document.getElementById("classesGrid");
  const emptyState = document.getElementById("emptyState");
  const filtered = getFilteredClasses();

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  grid.innerHTML = filtered.map(c => `
    <article class="class-card reveal in-view" data-action="open-modal" data-id="${c.id}">
      <img src="${c.image}" alt="${c.name} class" loading="lazy">
      <div class="class-card__overlay">
        <span class="class-card__category">${c.category}</span>
        <h3 class="class-card__name">${c.name}</h3>
        <span class="class-card__meta">${c.duration} &middot; ${c.level}</span>
      </div>
    </article>
  `).join("");
  observeReveal();
}

function syncFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === state.filter);
  });
}

/* =========================================================
   RENDER: PRICING
========================================================= */
function renderPricing() {
  const grid = document.getElementById("pricingGrid");
  grid.innerHTML = pricingPlans.map(p => `
    <div class="pricing-card ${p.featured ? "pricing-card--featured" : ""} reveal in-view">
      ${p.badge ? `<span class="pricing-card__badge">${p.badge}</span>` : ""}
      <h3 class="pricing-card__name">${p.name}</h3>
      <div class="pricing-card__price">$${p.price}<span>/mo</span></div>
      <div class="pricing-card__period">${p.period}</div>
      <ul class="pricing-card__features">
        ${p.features.map(f => `
          <li class="${f.enabled ? "" : "disabled"}">
            <i class="fa-solid ${f.enabled ? "fa-check" : "fa-xmark"}"></i> ${f.text}
          </li>
        `).join("")}
      </ul>
      <button class="btn btn--primary" data-action="choose-plan" data-plan="${p.name}">Choose Plan</button>
    </div>
  `).join("");
  observeReveal();
}

/* =========================================================
   RENDER: TESTIMONIALS
========================================================= */
function renderTestimonials() {
  const track = document.getElementById("testimonialsTrack");
  const dots = document.getElementById("testimonialsDots");

  track.innerHTML = `
    <div class="testimonials__slides" id="testimonialsSlides">
      ${testimonials.map(t => `
        <div class="testimonial-slide">
          <div class="testimonial-card">
            <div class="testimonial-card__stars">
              <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
            </div>
            <p class="testimonial-card__quote">"${t.quote}"</p>
            <div class="testimonial-card__person">
              <img src="${t.image}" alt="${t.name}" loading="lazy">
              <div>
                <div class="testimonial-card__name">${t.name}</div>
                <div class="testimonial-card__role">${t.role}</div>
              </div>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  dots.innerHTML = testimonials.map((_, i) => `
    <button data-action="testi-dot" data-index="${i}" aria-label="Go to testimonial ${i + 1}" class="${i === state.testimonialIndex ? "active" : ""}"></button>
  `).join("");

  updateTestimonialPosition();
}

function updateTestimonialPosition() {
  const slides = document.getElementById("testimonialsSlides");
  if (!slides) return;
  slides.style.transform = `translateX(-${state.testimonialIndex * 100}%)`;
  document.querySelectorAll("#testimonialsDots button").forEach((btn, i) => {
    btn.classList.toggle("active", i === state.testimonialIndex);
  });
}

function changeTestimonial(direction) {
  state.testimonialIndex = (state.testimonialIndex + direction + testimonials.length) % testimonials.length;
  updateTestimonialPosition();
}

/* =========================================================
   RENDER: GALLERY
========================================================= */
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = galleryImages.map(g => `
    <div class="gallery-item reveal ${g.size ? "gallery-item--" + g.size : ""}">
      <img src="${g.src}" alt="${g.alt}" loading="lazy">
    </div>
  `).join("");
  observeReveal();
}

/* =========================================================
   CLASS DETAILS MODAL
========================================================= */
function openClassModal(id) {
  const c = classes.find(cl => cl.id === id);
  if (!c) return;

  document.getElementById("modalContent").innerHTML = `
    <img src="${c.image}" alt="${c.name} class" class="modal__img">
    <div class="modal__info">
      <span class="modal__category">${c.category}</span>
      <h2 class="modal__name" id="modalClassName">${c.name}</h2>
      <p class="modal__desc">${c.description}</p>
      <div class="modal__meta">
        <div><strong>${c.duration}</strong>Duration</div>
        <div><strong>${c.level}</strong>Level</div>
      </div>
      <div class="modal__actions">
        <button class="btn btn--primary" data-action="book-class" data-id="${c.id}">Book This Class</button>
      </div>
    </div>
  `;

  const modal = document.getElementById("classModal");
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalCloseBtn").focus();
}

function closeClassModal() {
  const modal = document.getElementById("classModal");
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* =========================================================
   TOAST
========================================================= */
function showToast(message, icon = "fa-solid fa-circle-check") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

/* =========================================================
   SCROLL REVEAL
========================================================= */
let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }
  document.querySelectorAll(".reveal:not(.in-view)").forEach(el => revealObserver.observe(el));
}

/* =========================================================
   MOBILE MENU
========================================================= */
function initMobileMenu() {
  const hamburger = document.getElementById("hamburgerBtn");
  const mobileNav = document.getElementById("mobileNav");
  const overlay = document.getElementById("overlay");

  function toggle(open) {
    mobileNav.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  hamburger.addEventListener("click", () => {
    toggle(!mobileNav.classList.contains("active"));
  });
  overlay.addEventListener("click", () => toggle(false));
  mobileNav.querySelectorAll(".mobile-nav__link").forEach(link => {
    link.addEventListener("click", () => toggle(false));
  });
  document.getElementById("mobileSignInBtn").addEventListener("click", () => {
    toggle(false);
    openAuthModal();
  });
}

/* =========================================================
   AUTH MODAL (Sign In / Sign Up)
========================================================= */
function openAuthModal() {
  const modal = document.getElementById("authModal");
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("loginEmail").focus(), 200);
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function switchAuthTab(tab) {
  const tabs = document.getElementById("authTabs");
  const title = document.getElementById("authModalTitle");
  const subtitle = document.querySelector(".auth-modal__header p");
  tabs.dataset.active = tab;

  document.querySelectorAll(".auth-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (tab === "login") {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    title.textContent = "Welcome Back";
    subtitle.textContent = "Sign in to manage your membership and classes";
  } else {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    title.textContent = "Join FitnessHUB";
    subtitle.textContent = "Create an account to start your fitness journey";
  }
}

function validateField(input, errorEl, validator) {
  const valid = validator(input.value);
  input.classList.toggle("invalid", !valid);
  errorEl.classList.toggle("show", !valid);
  if (!valid) {
    input.classList.remove("invalid");
    void input.offsetWidth;
    input.classList.add("invalid");
  }
  return valid;
}

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isValidPassword = (v) => v.length >= 6;
const isNotEmpty = (v) => v.trim().length > 0;

function initAuthModal() {
  const signInBtn = document.getElementById("signInBtn");
  const closeBtn = document.getElementById("authModalCloseBtn");
  const backdrop = document.getElementById("authModalBackdrop");
  const tabs = document.getElementById("authTabs");

  signInBtn.addEventListener("click", openAuthModal);
  closeBtn.addEventListener("click", closeAuthModal);
  backdrop.addEventListener("click", closeAuthModal);

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".auth-tab");
    if (!btn) return;
    switchAuthTab(btn.dataset.tab);
  });

  document.querySelectorAll(".toggle-password").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      const icon = btn.querySelector("i");
      const isPassword = target.type === "password";
      target.type = isPassword ? "text" : "password";
      icon.className = isPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
    });
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");
    const emailValid = validateField(email, document.getElementById("loginEmailError"), isValidEmail);
    const passwordValid = validateField(password, document.getElementById("loginPasswordError"), isValidPassword);

    if (emailValid && passwordValid) {
      showToast("Signed in successfully", "fa-solid fa-circle-check");
      closeAuthModal();
      e.target.reset();
    }
  });

  document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName");
    const email = document.getElementById("signupEmail");
    const password = document.getElementById("signupPassword");
    const terms = document.getElementById("agreeTerms");

    const nameValid = validateField(name, document.getElementById("signupNameError"), isNotEmpty);
    const emailValid = validateField(email, document.getElementById("signupEmailError"), isValidEmail);
    const passwordValid = validateField(password, document.getElementById("signupPasswordError"), isValidPassword);

    if (nameValid && emailValid && passwordValid && terms.checked) {
      showToast("Account created — welcome to FitnessHUB", "fa-solid fa-circle-check");
      closeAuthModal();
      e.target.reset();
    } else if (!terms.checked) {
      showToast("Please agree to the Terms & Privacy Policy", "fa-solid fa-circle-exclamation");
    }
  });

  document.querySelectorAll(".auth-social button").forEach(btn => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.provider === "google" ? "Google" : "Facebook";
      showToast(`${provider} sign-in coming soon`, "fa-solid fa-circle-info");
    });
  });

  document.getElementById("forgotPasswordLink").addEventListener("click", (e) => {
    e.preventDefault();
    showToast("Password reset link sent if account exists", "fa-solid fa-envelope-circle-check");
  });
}

/* =========================================================
   EVENT DELEGATION
========================================================= */
function initDelegatedEvents() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;

    switch (action) {
      case "open-modal":
        openClassModal(Number(target.dataset.id));
        break;
      case "book-class": {
        const c = classes.find(cl => cl.id === Number(target.dataset.id));
        showToast(`Booked: ${c ? c.name : "class"}`, "fa-solid fa-calendar-check");
        closeClassModal();
        break;
      }
      case "choose-plan":
        showToast(`${target.dataset.plan} plan selected — redirecting to checkout`, "fa-solid fa-circle-check");
        break;
      case "testi-dot":
        state.testimonialIndex = Number(target.dataset.index);
        updateTestimonialPosition();
        break;
      case "social-link":
        e.preventDefault();
        showToast("Social profile coming soon", "fa-solid fa-circle-info");
        break;
    }
  });
}

/* =========================================================
   INIT
========================================================= */
function init() {
  document.getElementById("year").textContent = new Date().getFullYear();

  renderStats();
  renderTrainers();
  renderClasses();
  renderPricing();
  renderTestimonials();
  renderGallery();
  observeReveal();
  initMobileMenu();
  initDelegatedEvents();
  initAuthModal();

  // Filters
  document.getElementById("filterBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    syncFilterButtons();
    renderClasses();
  });

  // Modal close
  document.getElementById("modalCloseBtn").addEventListener("click", closeClassModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeClassModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeClassModal();
      closeAuthModal();
    }
  });

  // Testimonial nav
  document.getElementById("testiPrev").addEventListener("click", () => changeTestimonial(-1));
  document.getElementById("testiNext").addEventListener("click", () => changeTestimonial(1));

  // Newsletter subscribe
  document.getElementById("subscribeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("subscribeEmail");
    if (emailInput.value.trim()) {
      showToast("Free trial request sent — check your email", "fa-solid fa-envelope-circle-check");
      emailInput.value = "";
    }
  });

  // Footer placeholder links
  ["footerWorkoutTips", "footerHealth", "footerShop", "footerCareers", "footerNews"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Page coming soon", "fa-solid fa-circle-info");
      });
    }
  });

  // Active nav link highlighting on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__link");
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(sec => navObserver.observe(sec));

  // Auto-advance testimonials
  setInterval(() => changeTestimonial(1), 6000);
}

document.addEventListener("DOMContentLoaded", init);
