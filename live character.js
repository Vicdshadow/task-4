let input = document.getElementById("inputtext");
let charCount = document.getElementById("charcount");
input.oninput = function () {
  charCount.textContent = input.value.length;
};
