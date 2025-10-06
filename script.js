const form = document.querySelector("form");
const successMessage = document.getElementById("success-message");
// const firstNameField = document.getElementById("first-name");

function validateField(field) {
  const errorEl =
    field.type === "radio"
      ? field.closest("div").querySelector(".radio-error")
      : field.parentElement.querySelector(".error");
  if (field.value === "") {
    errorEl.classList.remove("hidden");
    return false;
  }
  errorEl.classList.add("hidden");
  return true;
}

form.querySelectorAll("input, textara").forEach((input) => {
  input.addEventListener("blur", () => {
    validateField(input);
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const fields = form.querySelectorAll("input, textarea");

  fields.forEach((field) => {
    console.log(`Checking ${field.name}`);
    const fieldValid = validateField(field);
    if (!fieldValid) {
      isValid = false;
    }
  });

  if (isValid) {
    // send form information
    successMessage.classList.remove(".hidden");
  } else {
    form.querySelector(":invalid").focus();
  }
});
