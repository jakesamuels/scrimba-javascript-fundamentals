let body = document.querySelector("body");
let slider = document.querySelector(".slider");

let generateBtn = document.querySelector(".generate-btn");
let passwordPrimary = document.querySelector(".password-primary");
let passwordSecondary = document.querySelector(".password-secondary");
let infoMessage = document.querySelector(".info-message");

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:',.<>?/";
const allCharacters = lowercase + uppercase + numbers + symbols;

function showInfoMessage() {
  infoMessage.style.color = "var(--paragraph-primary)";
  infoMessage.textContent = "Click on a password to copy it to your clipboard!";
  infoMessage.classList.remove("hidden");
}

function generatePassword() {
  let password = "";

  for (let i = 0; i < 15; i++) {
    let randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }

  showInfoMessage();

  return password;
}

function renderPasswords() {
  let password1 = generatePassword();
  let password2 = generatePassword();

  passwordPrimary.textContent = password1;
  passwordSecondary.textContent = password2;
}

async function copyToClipboard(passwordEl) {
  try {
    await navigator.clipboard.writeText(passwordEl.textContent);

    infoMessage.style.color = "var(--hightlight-color)";
    infoMessage.textContent = "Copied to clipboard!";

    setTimeout(() => {
      infoMessage.textContent = "";
    }, 2000);
  } catch (error) {
    console.error(error);
    infoMessage.style.color = "red";
    infoMessage.textContent = "Failed to copy password. Please try again.";
  }
}

slider.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  body.classList.toggle("dark-mode");
});

generateBtn.addEventListener("click", renderPasswords);

passwordPrimary.addEventListener("click", () => {
  copyToClipboard(passwordPrimary);
});

passwordSecondary.addEventListener("click", () => {
  copyToClipboard(passwordSecondary);
});
