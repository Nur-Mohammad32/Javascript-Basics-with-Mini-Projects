function generatePassword(
  length,
  includeLowerCase,
  includeUpperCase,
  includeNumber,
  includeSymbols,
) {
  const lowercasechars = "abcdefghijklmnopqrstuvwxyz";
  const uppercasechars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbolchars = "!@#$%^&*()_+-={}[]<>?";

  let allowedchars = "";
  let password = "";
  allowedchars += includeLowerCase ? lowercasechars : "";
  allowedchars += includeUpperCase ? uppercasechars : "";
  allowedchars += includeNumber ? numbers : "";
  allowedchars += includeSymbols ? symbolchars : "";

  if (length <= 0) {
    return `(password length must be at least 1)`;
  }
  if (allowedchars.length === 0) {
    return `(At least 1 set of characters needs to be selected)`;
  }

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedchars.length);
    password += allowedchars[randomIndex];
  }

  return password;
}

function getStrengthLabel(length, selectedSets) {
  if (selectedSets <= 1 || length < 8) {
    return "Weak";
  }
  if (selectedSets >= 3 && length >= 12) {
    return "Strong";
  }
  return "Medium";
}

const lengthInput = document.getElementById("lengthInput");
const lengthValue = document.getElementById("lengthValue");
const lowerInput = document.getElementById("lowercaseInput");
const upperInput = document.getElementById("uppercaseInput");
const numberInput = document.getElementById("numberInput");
const symbolInput = document.getElementById("symbolsInput");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const passwordOutput = document.getElementById("passwordOutput");
const strengthBadge = document.getElementById("strengthBadge");

lengthInput.addEventListener("input", () => {
  lengthValue.textContent = lengthInput.value;
});

generateBtn.addEventListener("click", () => {
  const passwordLength = Number(lengthInput.value);
  const includeLowerCase = lowerInput.checked;
  const includeUpperCase = upperInput.checked;
  const includeNumber = numberInput.checked;
  const includeSymbols = symbolInput.checked;

  const password = generatePassword(
    passwordLength,
    includeLowerCase,
    includeUpperCase,
    includeNumber,
    includeSymbols,
  );

  passwordOutput.textContent = password;

  const selectedSets = [
    includeLowerCase,
    includeUpperCase,
    includeNumber,
    includeSymbols,
  ].filter(Boolean).length;

  strengthBadge.textContent = `Strength: ${getStrengthLabel(
    passwordLength,
    selectedSets,
  )}`;
});

copyBtn.addEventListener("click", async () => {
  const text = passwordOutput.textContent;

  if (!text || text.includes("at least")) {
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1000);
  } catch (error) {
    copyBtn.textContent = "Copy failed";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1200);
  }
});
