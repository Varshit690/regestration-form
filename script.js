const form = document.getElementById("registrationForm");
const entriesTable = document.getElementById("entriesTable");

// Load saved entries
let userEntries = JSON.parse(localStorage.getItem("user-entries")) || [];
displayEntries();

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Clear previous errors
  document.querySelectorAll("p[id$='Error']").forEach(el => el.textContent = "");

  let isValid = true;

  // Name Validation
  const name = document.getElementById("name").value.trim();
  if (!name) {
    document.getElementById("nameError").textContent = "Please fill in this field.";
    isValid = false;
  }

  // Email Validation
  const email = document.getElementById("email").value.trim();
  if (!email) {
    document.getElementById("emailError").textContent = "Please fill in this field.";
    isValid = false;
  } else if (!email.includes("@")) {
    document.getElementById("emailError").textContent =
      `Please include an '@' in the email address. '${email}' is missing an '@'.`;
    isValid = false;
  }

  // Password Validation
  const password = document.getElementById("password").value.trim();
  if (!password) {
    document.getElementById("passwordError").textContent = "Please fill in this field.";
    isValid = false;
  }

  // DOB Validation
  const dob = document.getElementById("dob").value;
  if (!dob) {
    document.getElementById("dobError").textContent = "Please fill in this field.";
    isValid = false;
  } else {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 55);

    const maxDate = new Date();
    maxDate.setFullYear(today.getFullYear() - 18);

    if (birthDate < minDate) {
      document.getElementById("dobError").textContent =
        `Value must be ${minDate.toLocaleDateString("en-GB")} or later.`;
      isValid = false;
    } else if (birthDate > maxDate) {
      document.getElementById("dobError").textContent =
        `Value must be ${maxDate.toLocaleDateString("en-GB")} or earlier.`;
      isValid = false;
    }
  }

  // Terms Validation
  const terms = document.getElementById("terms").checked;
  if (!terms) {
    document.getElementById("termsError").textContent =
      "Please tick this box if you want to proceed.";
    isValid = false;
  }

  // If Valid -> Save Entry
  if (isValid) {
    const entry = {
      name,
      email,
      password,
      dob,
      terms
    };

    userEntries.push(entry);
    localStorage.setItem("user-entries", JSON.stringify(userEntries));
    displayEntries();
    form.reset();
  }
});

// Display entries in table
function displayEntries() {
  entriesTable.innerHTML = "";
  userEntries.forEach(entry => {
    const row = `<tr>
      <td class="border px-3 py-2">${entry.name}</td>
      <td class="border px-3 py-2">${entry.email}</td>
      <td class="border px-3 py-2">${entry.password}</td>
      <td class="border px-3 py-2">${entry.dob}</td>
      <td class="border px-3 py-2">${entry.terms ? "Yes" : "No"}</td>
    </tr>`;
    entriesTable.innerHTML += row;
  });
}
