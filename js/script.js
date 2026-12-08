"use strict";

const services = [
  { name: "Community Health Advice", category: "health", description: "Friendly, independent guidance for finding local NHS and community health support.", icon: "heart" },
  { name: "Mental Health Drop-in", category: "mental", description: "A welcoming place to talk, listen and find the right next step.", icon: "chat" },
  { name: "Walking & Active Groups", category: "social", description: "Low-pressure walks and gentle movement groups across Coventry.", icon: "walk" },
  { name: "Carers Support Network", category: "practical", description: "Information, peer support and respite options for unpaid carers.", icon: "people" },
  { name: "Money & Benefits Guidance", category: "practical", description: "Clear support with benefits, household costs and practical planning.", icon: "coins" },
  { name: "Counselling Information", category: "mental", description: "Help understanding confidential talking therapies and local options.", icon: "leaf" },
  { name: "Volunteer Health Champions", category: "health", description: "Free community-led sessions on everyday health and prevention.", icon: "shield" },
  { name: "Neighbourhood Social Club", category: "social", description: "Friendly weekly activities designed to reduce isolation.", icon: "coffee" },
  { name: "Accessible Transport Advice", category: "practical", description: "Information about door-to-door travel and local transport concessions.", icon: "bus" }
];

const events = [
  { title: "Community Park Walk", category: "active", date: "2027-01-12", day: "12", month: "JAN", time: "10:00 - 11:30", place: "War Memorial Park", description: "A relaxed, all-paces walk with a refreshment stop.", image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=700&q=85", alt: "A group enjoying an outdoor walk" },
  { title: "Coffee & Conversation", category: "social", date: "2027-01-16", day: "16", month: "JAN", time: "14:00 - 15:30", place: "Fictional Foleshill Hub", description: "Drop in for tea, chat and a friendly introduction to local groups.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=85", alt: "People socialising around tables in a cafe" },
  { title: "Mindful Making Workshop", category: "creative", date: "2027-01-20", day: "20", month: "JAN", time: "18:00 - 19:30", place: "Coventry Community Arts", description: "Gentle creative exercise with no experience or materials needed.", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=700&q=85", alt: "Colourful creative artwork on a table" },
  { title: "Know Your Wellbeing Rights", category: "learning", date: "2027-01-24", day: "24", month: "JAN", time: "12:30 - 14:00", place: "Online and at The Hub", description: "A plain-language session on care, benefits and community support.", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=85", alt: "An instructor presenting to a small group" },
  { title: "Community Garden Morning", category: "active", date: "2027-01-28", day: "28", month: "JAN", time: "09:30 - 12:00", place: "Cheylesmore Garden", description: "Plant, prune or simply chat over a cup of tea in the garden.", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85", alt: "Hands tending plants in a community garden" },
  { title: "Fictional Family Food Club", category: "social", date: "2027-02-02", day: "02", month: "FEB", time: "17:30 - 19:00", place: "St Michael's Community Room", description: "Cook a simple meal and take a shared seat at the table.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85", alt: "A colourful and healthy shared meal" }
];

const iconMarkup = {
  heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/><path d="M8 9h8M8 13h5"/></svg>',
  walk: '<svg viewBox="0 0 24 24"><circle cx="13" cy="4" r="2"/><path d="m10 22 2-7-3-3 2-5 4 3 4 1M12 15l4 7"/></svg>',
  people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></svg>',
  coins: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M16 8.5c-1-1-5-1-5 1.5 0 3 6 1 6 4 0 2.5-4 3-7 1M12 6v12"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M20 3C10 3 4 8 4 14c0 4 3 7 7 7 6 0 9-6 9-18Z"/><path d="M4 21c3-6 7-9 12-12"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M12 7v8M8 11h8"/></svg>',
  coffee: '<svg viewBox="0 0 24 24"><path d="M5 7h12v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5Z"/><path d="M17 9h2a3 3 0 0 1 0 6h-2M8 3v2M12 3v2M16 3v2"/></svg>',
  bus: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="15" rx="3"/><path d="M3 11h18M7 18v3M17 18v3"/><circle cx="7" cy="15" r="1"/><circle cx="17" cy="15" r="1"/></svg>'
};

function renderServices(items = services) {
  const grid = document.getElementById("service-grid");
  grid.innerHTML = items.map((service) => `
    <article class="service-card" data-category="${service.category}">
      <span class="service-icon" aria-hidden="true">${iconMarkup[service.icon]}</span>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <a href="#contact" data-service="${service.name}">Find out more <span aria-hidden="true">→</span></a>
    </article>`).join("");
}

function renderEvents(items = events) {
  const grid = document.getElementById("event-grid");
  grid.innerHTML = items.map((event) => `
    <article class="event-card" data-category="${event.category}">
      <div class="event-image">
        <img src="${event.image}" alt="${event.alt}" width="700" height="420">
        <time class="event-date" datetime="${event.date}"><strong>${event.day}</strong><span>${event.month}</span></time>
      </div>
      <div class="event-body">
        <span class="event-meta">${event.category}</span>
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <div class="event-footer"><span>${event.time}<br>${event.place}</span><button class="book-button" type="button" data-event="${event.title}">Register →</button></div>
      </div>
    </article>`).join("");
  bindBookingButtons();
}

let activeServiceFilter = "all";
let activeEventFilter = "all";

function filterServices() {
  const query = document.getElementById("service-search").value.trim().toLowerCase();
  const filtered = services.filter((item) =>
    (activeServiceFilter === "all" || item.category === activeServiceFilter) &&
    `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query)
  );
  renderServices(filtered);
  document.getElementById("service-no-results").hidden = filtered.length !== 0;
}

function filterEvents() {
  const query = document.getElementById("event-search").value.trim().toLowerCase();
  const filtered = events.filter((item) =>
    (activeEventFilter === "all" || item.category === activeEventFilter) &&
    `${item.title} ${item.description} ${item.place} ${item.category}`.toLowerCase().includes(query)
  );
  renderEvents(filtered);
  document.getElementById("event-no-results").hidden = filtered.length !== 0;
}

function setupFilters(containerId, setActive, applyFilter) {
  document.getElementById(containerId).addEventListener("click", (event) => {
    const button = event.target.closest(".filter-chip");
    if (!button) return;
    event.currentTarget.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.remove("active");
      chip.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    setActive(button.dataset.filter);
    applyFilter();
  });
}

function setFieldError(field, message) {
  const error = field.closest(".field")?.querySelector(".field-error");
  field.setAttribute("aria-invalid", message ? "true" : "false");
  if (error) error.textContent = message;
}

function validateField(field) {
  let message = "";
  if (field.required && !field.value.trim()) message = "Please complete this field.";
  else if (field.type === "email" && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) message = "Enter a valid email address.";
  setFieldError(field, message);
  return !message;
}

function setupFormValidation(formId) {
  const form = document.getElementById(formId);
  form.querySelectorAll("input[required], textarea[required], select[required]").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });
  return form;
}

function clearFormErrors(form) {
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.setAttribute("aria-invalid", "false"));
  form.querySelectorAll(".field-error").forEach((error) => { error.textContent = ""; });
}

async function postToLocalApi(endpoint, payload) {
  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    if (error instanceof TypeError) throw new Error("Could not reach the local API. Make sure the website server is running.");
    throw error;
  }

  let result;
  try {
    result = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error("The local API returned an unreadable response.");
    throw error;
  }
  if (!response.ok) throw new Error(result.error || "The local API rejected the submission.");
  if (typeof result.message !== "string") throw new Error("The local API returned an invalid confirmation.");
  return result.message;
}

function bindBookingButtons() {
  document.querySelectorAll(".book-button").forEach((button) => {
    button.addEventListener("click", () => openBooking(button.dataset.event));
  });
}

function openBooking(eventName) {
  const dialog = document.getElementById("booking-dialog");
  document.getElementById("booking-event-name").textContent = eventName;
  document.getElementById("booking-form").querySelector(".form-status").textContent = "";
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.getElementById("booking-name").focus();
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderEvents();
  document.getElementById("year").textContent = new Date().getFullYear();

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navToggle.querySelector(".sr-only").textContent = open ? "Open navigation menu" : "Close navigation menu";
    primaryNav.classList.toggle("open", !open);
  });
  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  const navLinks = [...primaryNav.querySelectorAll("a")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });
  sections.forEach((section) => observer.observe(section));

  const revealObserver = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  document.getElementById("service-search").addEventListener("input", filterServices);
  document.getElementById("event-search").addEventListener("input", filterEvents);
  document.getElementById("quick-search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const query = document.getElementById("quick-search").value;
    document.getElementById("service-search").value = query;
    activeServiceFilter = "all";
    document.querySelectorAll("#service-filters .filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === "all");
      chip.setAttribute("aria-pressed", String(chip.dataset.filter === "all"));
    });
    filterServices();
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  });
  setupFilters("service-filters", (value) => { activeServiceFilter = value; }, filterServices);
  setupFilters("event-filters", (value) => { activeEventFilter = value; }, filterEvents);

  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("contact-topic").value = link.dataset.service.includes("Mental") ? "Mental wellbeing" : "Health and care";
    });
  });

  document.querySelectorAll(".accordion-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      document.getElementById(button.getAttribute("aria-controls")).hidden = expanded;
    });
  });

  const bookingDialog = document.getElementById("booking-dialog");
  bookingDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      if (typeof bookingDialog.close === "function") bookingDialog.close();
      else bookingDialog.removeAttribute("open");
    }
  });
  document.querySelector(".dialog-close").addEventListener("click", () => {
    if (typeof bookingDialog.close === "function") bookingDialog.close();
    else bookingDialog.removeAttribute("open");
  });
  bookingDialog.addEventListener("click", (event) => {
    if (event.target === bookingDialog) {
      if (typeof bookingDialog.close === "function") bookingDialog.close();
      else bookingDialog.removeAttribute("open");
    }
  });

  const bookingForm = setupFormValidation("booking-form");
  const consent = document.getElementById("booking-consent");
  const consentError = document.getElementById("booking-consent-error");
  consent.addEventListener("change", () => {
    consent.setAttribute("aria-invalid", String(!consent.checked));
    consentError.textContent = consent.checked ? "" : "Please confirm that this is a fictional event.";
  });
  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const requiredFields = [...bookingForm.querySelectorAll("input[required], textarea[required], select[required]")].filter((field) => field.type !== "checkbox");
    const fieldsValid = requiredFields.every(validateField);
    consent.setAttribute("aria-invalid", String(!consent.checked));
    consentError.textContent = consent.checked ? "" : "Please confirm that this is a fictional event.";
    if (!fieldsValid || !consent.checked) {
      bookingForm.querySelector(":invalid")?.focus();
      return;
    }
    const status = bookingForm.querySelector(".form-status");
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    status.textContent = "Sending to the local demonstration API...";
    submitButton.disabled = true;
    try {
      status.textContent = await postToLocalApi("/api/booking", {
        name: document.getElementById("booking-name").value.trim(),
        email: document.getElementById("booking-email").value.trim(),
        event: document.getElementById("booking-event-name").textContent,
        access: document.getElementById("booking-access").value.trim(),
        consent: consent.checked
      });
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : "The local API submission failed.";
      submitButton.disabled = false;
    }
  });
  bookingDialog.addEventListener("close", () => {
    bookingForm.reset();
    bookingForm.querySelector('button[type="submit"]').disabled = false;
    clearFormErrors(bookingForm);
    bookingForm.querySelector(".form-status").textContent = "";
  });

  const contactForm = setupFormValidation("contact-form");
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const requiredFields = [...contactForm.querySelectorAll("input[required], textarea[required], select[required]")];
    const valid = requiredFields.every(validateField);
    if (!valid) {
      contactForm.querySelector("[aria-invalid='true']")?.focus();
      return;
    }
    const status = contactForm.querySelector(".form-status");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    status.textContent = "Sending to the local demonstration API...";
    submitButton.disabled = true;
    try {
      status.textContent = await postToLocalApi("/api/contact", Object.fromEntries(new FormData(contactForm).entries()));
      contactForm.reset();
      clearFormErrors(contactForm);
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : "The local API submission failed.";
    } finally {
      submitButton.disabled = false;
    }
  });

  const feedbackForm = document.getElementById("feedback-form");
  const ratingGroup = feedbackForm.querySelector(".rating");
  const ratingError = document.getElementById("feedback-rating-error");
  feedbackForm.querySelectorAll('input[name="rating"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      ratingGroup.setAttribute("aria-invalid", "false");
      ratingError.textContent = "";
    });
  });
  feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const rating = form.querySelector('input[name="rating"]:checked');
    const comment = document.getElementById("feedback-comment");
    const validComment = validateField(comment);
    const status = form.querySelector(".form-status");
    if (!rating) {
      ratingGroup.setAttribute("aria-invalid", "true");
      ratingError.textContent = "Choose a rating from 1 to 5.";
      status.textContent = "Please complete the rating.";
      form.querySelector('input[name="rating"]').focus();
      return;
    }
    if (!validComment) {
      comment.focus();
      return;
    }
    const submitButton = form.querySelector('button[type="submit"]');
    status.textContent = "Sending to the local demonstration API...";
    submitButton.disabled = true;
    try {
      status.textContent = await postToLocalApi("/api/feedback", {
        rating: Number(rating.value),
        comment: comment.value.trim()
      });
      form.reset();
      clearFormErrors(form);
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : "The local API submission failed.";
    } finally {
      submitButton.disabled = false;
    }
  });
});
