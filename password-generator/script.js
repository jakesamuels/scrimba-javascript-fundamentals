let generateBtn = document.querySelector(".generate-btn");
let passwordPrimary = document.querySelector(".password-primary");
let passwordSecondary = document.querySelector(".password-secondary");

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:',.<>?/";
const allCharacters = lowercase + uppercase + numbers + symbols;

function generatePassword() {
  let password = "";

  for (let i = 0; i < 15; i++) {
    let randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }

  return password;
}

function renderPasswords() {
  let password1 = generatePassword();
  let password2 = generatePassword();

  passwordPrimary.textContent = password1;
  passwordSecondary.textContent = password2;
}

generateBtn.addEventListener("click", renderPasswords);
