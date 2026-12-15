document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("name");
      const name = nameInput ? nameInput.value.trim() : "";
      statusEl.textContent = name
        ? `Thank you, ${name}! Your message has been recorded locally.`
        : "Thank you! Your message has been recorded locally.";
      form.reset();
    });
  }
});
