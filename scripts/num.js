document.addEventListener("DOMContentLoaded", function() {
  const numberInput = document.getElementById("numberInput");
  const numberButtons = document.querySelectorAll(".numberButton");
  const clearButton = document.getElementById("clearButton");

  numberButtons.forEach(button => {
    button.addEventListener("click", function() {
      numberInput.value += button.textContent;
    });
  });

  clearButton.addEventListener("click", function() {
    numberInput.value = "";
  });
});

