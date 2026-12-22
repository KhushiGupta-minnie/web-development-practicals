const result = document.getElementById("result");

function calculate(operator) {
  const value1 = document.getElementById("num1").value;
  const value2 = document.getElementById("num2").value;

  // Check that both boxes are filled
  if (value1 === "" || value2 === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(value1);
  const b = Number(value2);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else {
    if (b === 0) {
      result.textContent = "Cannot divide by zero.";
      return;
    }
    answer = a / b;
  }

  // Round off long decimals, e.g. 0.1 + 0.2 shows 0.3
  result.textContent = "Result: " + Number(answer.toPrecision(12));
}

document.querySelectorAll("button").forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.op);
  });
});