document.documentElement.classList.add("js");

const contactForm = document.querySelector(".contact-form");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");
const projectDialog = document.querySelector("#project-dialog");
const dialogClose = document.querySelector(".dialog-close");
const dialogImage = document.querySelector("#dialog-image");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogMeta = document.querySelector("#dialog-meta");

let lastProjectTrigger = null;

function setNavOpen(isOpen) {
  if (!navToggle || !primaryNav) {
    return;
  }

  navToggle.setAttribute("aria-expanded", String(isOpen));
  primaryNav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("nav-open", isOpen);
}

function closeProjectDialog() {
  if (projectDialog && projectDialog.open) {
    projectDialog.close();
  }
}

function openProjectDialog(projectId, trigger) {
  const source = document.getElementById(projectId);
  if (!projectDialog || !source) {
    return;
  }

  const image = source.querySelector("img");
  const category = source.querySelector(".category");
  const title = source.querySelector("h3");
  const summary = source.querySelector(".project-summary");
  const meta = source.querySelector(".meta-list");

  dialogImage.src = image.getAttribute("src");
  dialogImage.alt = image.getAttribute("alt") || "";
  dialogImage.hidden = false;
  dialogCategory.textContent = category.textContent;
  dialogTitle.textContent = title.textContent;
  dialogDescription.textContent = summary.textContent;
  dialogMeta.innerHTML = meta.innerHTML;

  lastProjectTrigger = trigger;
  setNavOpen(false);
  document.body.classList.add("dialog-open");
  projectDialog.showModal();
  dialogClose.focus();
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setNavOpen(false);
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      setNavOpen(false);
    }
  });
}

document.querySelectorAll("[data-open-project]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openProjectDialog(trigger.getAttribute("data-open-project"), trigger);
  });
});

if (projectDialog && dialogClose) {
  dialogClose.addEventListener("click", closeProjectDialog);

  projectDialog.addEventListener("click", (event) => {
    const rect = projectDialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (event.target === projectDialog || clickedOutside) {
      closeProjectDialog();
    }
  });

  projectDialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    dialogImage.hidden = true;
    dialogImage.removeAttribute("src");
    dialogImage.alt = "";
    if (lastProjectTrigger) {
      lastProjectTrigger.focus();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  if (projectDialog && projectDialog.open) {
    return;
  }

  if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
    setNavOpen(false);
    navToggle.focus();
  }
});

function setFieldError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");

  if (!error) {
    return;
  }

  error.hidden = !message;
  error.textContent = message;
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm() {
  const name = contactForm.querySelector("#name");
  const email = contactForm.querySelector("#email");
  const subject = contactForm.querySelector("#subject");
  const message = contactForm.querySelector("#message");
  let firstInvalid = null;

  const checks = [
    [name, name.value.trim() ? "" : "Enter your name."],
    [email, !email.value.trim() ? "Enter your email address." : validateEmail(email.value.trim()) ? "" : "Enter a valid email address."],
    [subject, subject.value.trim() ? "" : "Enter a subject."],
    [message, message.value.trim().length >= 12 ? "" : "Enter a message of at least 12 characters."],
  ];

  checks.forEach(([field, errorMessage]) => {
    setFieldError(field, errorMessage);
    if (errorMessage && !firstInvalid) {
      firstInvalid = field;
    }
  });

  return firstInvalid;
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    const firstInvalid = validateForm();

    if (firstInvalid) {
      status.textContent = "Please correct the highlighted fields. This demonstration form does not send messages.";
      firstInvalid.focus();
      return;
    }

    status.textContent = "Validation passed. This demonstration form did not send or store your message.";
    contactForm.reset();
    ["name", "email", "subject", "message"].forEach((id) => {
      setFieldError(document.getElementById(id), "");
    });
  });

  contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateForm();
      }
    });
  });
}
