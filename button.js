let count = 0;
let button = document.getElementById("btn");
let countDisplay = document.getElementById("count");
button.onclick = function () {
  count = count + 1;
  countDisplay.textcontent = count;
};
