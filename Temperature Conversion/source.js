const textBox = document.getElementById("textBox");
const tofarenheit = document.getElementById("tofarenheit");
const toCelcius = document.getElementById("toCelcius");
const result = document.getElementById("result");

let temp;

function convert() {
  if (tofarenheit.checked) {
    temp = Number(textBox.value);
    temp = (temp * 9) / 5 + 32;
    result.textContent = temp + "°F";
  } else if (toCelcius.checked) {
    temp = Number(textBox.value);
    temp = (temp - 32) * (5 / 9);
    result.textContent = temp + "°C";
  } else {
    result.textContent = "Select a Unit";
  }
}
