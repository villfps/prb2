function calculate() {
  let x = parseFloat(document.getElementById("num1").value);
  let y = parseFloat(document.getElementById("num2").value);
  let output = "";

  if (isNaN(x) || isNaN(y)) {
    output = "Please enter both numbers.";
  } else {
    output += "Sum: " + (x + y) + "<br>";
    output += "Difference: " + (x - y) + "<br>";
    output += "Product: " + (x * y) + "<br>";
    output += "Quotient: " + (y !== 0 ? (x / y) : "Undefined (division by zero)") + "<br>";
  }

  document.getElementById("result").innerHTML = output;
}
