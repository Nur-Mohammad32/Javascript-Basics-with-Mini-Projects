function generatePassword(
  length,
  includeLowerCase,
  includeNumber,
  includeSymbols,
) {
  const lowercasechars = "abcdefghijklmnopqestuvwxyz";
  const uppercasechars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbolchars = "!@#$&^%$()*/{?";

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

const passwordLength = 12;
const includeLowerCase = true;
const includeUpperCase = true;
const includeNumber = true;
const includeSymbols = true;

const password = generatePassword(
  passwordLength,
  includeLowerCase,
  includeNumber,
  includeSymbols,
);
console.log(`Generated password : ${password}`);
