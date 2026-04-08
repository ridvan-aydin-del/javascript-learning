// Klavye Eventleri
// keypress : sadece harf ve sayılarda çalışır. (shift, capslock vs. de çalışmaz)
// keydown : her şeyi algılar. (shift, capslock vs. de çalışır)
// keyup : tuştan elini kaldırdığında çalışır
document.addEventListener("keypress", run);
function run(e) {
  console.log(e.key); // bastığın tuşu gösterir
}
const cardTitle = document.querySelectorAll(".card-title")[0];
const input = document.querySelector("#todoName");

console.log(cardTitle);
input.addEventListener("keyup", run2);
function run2(e) {
  console.log(e.target.value);
  cardTitle.textContent = e.target.value;
}
