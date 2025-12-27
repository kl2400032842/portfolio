// Dark mode toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Scroll to projects
document.getElementById("goProjects").addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});

// Active nav
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  links.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  // BLOCK NUMBERS IN NAME FIELD
  nameInput.addEventListener("keydown", function (e) {
    const key = e.key;

    if (
      key === "Backspace" ||
      key === "Delete" ||
      key === "Tab" ||
      key === "ArrowLeft" ||
      key === "ArrowRight"
    ) return;

    if (
      (key >= "A" && key <= "Z") ||
      (key >= "a" && key <= "z") ||
      key === " " ||
      key === "-" ||
      key === "'"
    ) return;

    e.preventDefault();
  });

  // CLEAN PASTED INPUT
  nameInput.addEventListener("input", function () {
    let clean = "";
    for (let ch of nameInput.value) {
      if (
        (ch >= "A" && ch <= "Z") ||
        (ch >= "a" && ch <= "z") ||
        ch === " " ||
        ch === "-" ||
        ch === "'"
      ) clean += ch;
    }
    nameInput.value = clean;
  });

  // FORM VALIDATION
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
      nameError.textContent = "Name must be at least 2 characters";
      valid = false;
    }

    const at = email.indexOf("@");
    const dot = email.lastIndexOf(".");
    if (email === "" || at <= 0 || dot <= at + 1 || dot === email.length - 1) {
      emailError.textContent = "Enter a valid email address";
      valid = false;
    }

    if (message.length < 10) {
      messageError.textContent = "Message must be at least 10 characters";
      valid = false;
    }

    if (valid) {
      alert("Message sent successfully!");
      form.reset();
    }
  });

});
