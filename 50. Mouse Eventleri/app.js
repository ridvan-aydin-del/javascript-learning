// Ders 1
const clearButton = document.querySelector("#todoClearButton");
clearButton.addEventListener("click", function () {
  alert("merhaba");
});

clearButton.addEventListener("click", changeTitle);
function changeTitle() {
  document.querySelectorAll(".card-title")[1].textContent = "Değişti";
}

function changeTitle2(e) {
  console.log(e);
  console.log(e.target);
  console.log(e.target.textContent);
  console.log(e.target.className);
}

// Ders 2
// click
// dbclick
// mouseover etiketin içine girince çalışır
// mouseout etiketin dışına çıktığında çalışır. etiketin içindeki diğer html etiketlere geçtiğinde de çalışır
// mouseenter etiketin içine girdiğinde çalışır. etiketin içindeki diğer html etiketlere geçtiğinde çalışmaz
// mouseleave
document.addEventListener("DOMContentLoaded", run);
function run() {
  alert("sayfa yüklendi");
}
window.addEventListener("load", run);

const cardTitle = document.querySelectorAll(".card-title")[1];
cardTitle.addEventListener("click", run2);

function run2(e) {
  console.log(e);
}
const cardBody = document.querySelectorAll(".card-body")[1];
