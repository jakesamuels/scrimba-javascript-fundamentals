let body = document.querySelector("body");
let slider = document.querySelector(".slider");

const inputEl = document.getElementById("unit-input");
const inputLabel = document.getElementById("input-label");
const convertBtn = document.getElementById("convert-button");
const lengthResult = document.getElementById("length-result");
const volumeResult = document.getElementById("volume-result");
const massResult = document.getElementById("mass-result");

const lengthConversionFactor = 3.28084;
const volumeConversionFactor = 3.78541;
const massConversionFactor = 2.20462;

function convertUnits(
  inputValue,
  measurementType,
  conversionFactor,
  fromUnit,
  toUnit,
) {
  const convertedValue = Number(inputValue);
  let output = "";

  if (measurementType === "length" || measurementType === "mass") {
    output = `${convertedValue} ${fromUnit} = ${(convertedValue * conversionFactor).toFixed(3)} ${toUnit} |
${convertedValue} ${toUnit} = ${(convertedValue / conversionFactor).toFixed(3)} ${fromUnit}`;
  } else {
    output = `${convertedValue} ${fromUnit} = ${(convertedValue / conversionFactor).toFixed(3)} ${toUnit} |
${convertedValue} ${toUnit} = ${(convertedValue * conversionFactor).toFixed(3)} ${fromUnit}`;
  }

  return output;
}

inputEl.addEventListener("click", function () {
  inputEl.value = "";
  inputEl.placeholder = "";
});

slider.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  body.classList.toggle("dark-mode");
});

convertBtn.addEventListener("click", function () {
  inputLabel.classList.remove("error");
  inputLabel.textContent = "Enter a value to convert";

  if (!Number.isNaN(Number(inputEl.value))) {
    lengthResult.textContent = convertUnits(
      inputEl.value,
      "length",
      lengthConversionFactor,
      "meters",
      "feet",
    );

    volumeResult.textContent = convertUnits(
      inputEl.value,
      "volume",
      volumeConversionFactor,
      "litres",
      "gallon",
    );

    massResult.textContent = convertUnits(
      inputEl.value,
      "mass",
      massConversionFactor,
      "kilos",
      "pounds",
    );
  } else {
    inputLabel.textContent = "Please enter a value number";
    inputLabel.classList.add("error");
  }
});
