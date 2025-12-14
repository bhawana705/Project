 function convertTemp() {
  let temp = document.getElementById("tempInput").value;
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");

  if (temp === "") {
    result.innerHTML ="Please enter a value";
    return;
  }
 
  temp = parseFloat(temp);

  if (unit === "fahrenheit") {
    let celsius = (temp - 32) * 5 / 9;
    result.innerHTML = `Converted Temperature: ${celsius.toFixed(2)}°C`;
  } else {
    let fahrenheit = (temp * 9 / 5) + 32;
    result.innerHTML = `Converted Temperature: ${fahrenheit.toFixed(2)}°F`;
  }
}