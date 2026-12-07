(() => {
  const form = document.querySelector("#feedback-form");
  const dialog = document.querySelector("#feedback-success");
  const submitButton = document.querySelector("#feedback-submit");
  if (!form || !dialog || !submitButton) return;

  // Перевіряємо навчальний формат, а не існування адреси чи номера.
  const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
  const phonePattern = /^\+380[0-9]{9}$/;
  const rules = {
    name: value => Array.from(value.trim()).length >= 2,
    email: value => emailPattern.test(value.trim()),
    phone: value => phonePattern.test(value),
    message: value => Array.from(value.trim()).length >= 10,
    consent: checked => checked
  };
  const messages = {
    name: "Введіть ім’я (щонайменше 2 символи).",
    email: "Введіть електронну пошту у форматі name@example.com.",
    phone: "Введіть +380 і 9 цифр без пробілів.",
    message: "Повідомлення має містити щонайменше 10 символів.",
    consent: "Підтвердьте згоду, щоб продовжити."
  };
  const fields = Object.keys(rules).map(key => ({
    key,
    input: document.querySelector("#feedback-" + key),
    error: document.querySelector("#feedback-" + key + "-error")
  }));
  const touched = new Set();

  function validate({ key, input, error }) {
    const valid = rules[key](key === "consent" ? input.checked : input.value);
    const message = valid ? "" : messages[key];
    if (error.textContent !== message) error.textContent = message;
    input.setAttribute("aria-invalid", String(!valid));
    input.classList.toggle("is-valid", valid);
    input.classList.toggle("border-green-500", valid);
    input.classList.toggle("border-red-500", !valid);
    return valid;
  }

  // Першу помилку показуємо після виходу з поля або перевірки форми.
  fields.forEach(field => {
    field.input.addEventListener("blur", () => {
      touched.add(field.key);
      validate(field);
    });
    field.input.addEventListener(field.key === "consent" ? "change" : "input", () => {
      if (field.key === "consent") touched.add(field.key);
      if (touched.has(field.key)) validate(field);
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    let firstInvalid = null;
    fields.forEach(field => {
      touched.add(field.key);
      if (!validate(field) && firstInvalid === null) firstInvalid = field.input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Не виконуємо мережевих запитів: успіх означає лише перевірку.
    dialog.showModal();
    form.reset();
    touched.clear();
    fields.forEach(({ input, error }) => {
      input.removeAttribute("aria-invalid");
      input.classList.remove("is-valid", "border-green-500", "border-red-500");
      error.textContent = "";
    });
  });

  // Нативний dialog обробляє Escape та залишає Tab усередині.
  dialog.addEventListener("close", () => submitButton.focus());
  submitButton.disabled = false;
})();
