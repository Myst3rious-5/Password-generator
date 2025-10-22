const passwordEl = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const strengthBar = document.getElementById("strengthBar");

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+[]{}<>?/|";

lengthEl.addEventListener("input", () => {
  lengthValue.textContent = lengthEl.value;
});

generateBtn.addEventListener("click", () => {
  const length = +lengthEl.value;
  let chars = "";
  if (uppercaseEl.checked) chars += upper;
  if (lowercaseEl.checked) chars += lower;
  if (numbersEl.checked) chars += numbers;
  if (symbolsEl.checked) chars += symbols;

  if (chars === "") {
    passwordEl.value = "Select at least one option!";
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  passwordEl.value = password;
  checkStrength(password);
});

copyBtn.addEventListener("click", () => {
  passwordEl.select();
  document.execCommand("copy");
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1000);
});

function checkStrength(password) {
  let strength = 0;
  if (password.length > 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength <= 2) {
    strengthBar.style.background = "red";
    strengthBar.style.width = "25%";
  } else if (strength === 3) {
    strengthBar.style.background = "orange";
    strengthBar.style.width = "50%";
  } else if (strength === 4) {
    strengthBar.style.background = "yellow";
    strengthBar.style.width = "75%";
  } else {
    strengthBar.style.background = "limegreen";
    strengthBar.style.width = "100%";
  }
}
