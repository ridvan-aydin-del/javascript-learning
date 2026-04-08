// Input Eventleri

// focus
// blur : focus'tan çıktığında tetiklenir
// copy : kopyaladığın zaman çalışır
// paste : yapıştırdığın zaman çalışır
// cut : kestiğin zaman çalışır
// select : bir yazıyı seçtiğin zaman çalışır

const todo = document.querySelector("#todoName");
todo.addEventListener("focus", run);
todo.addEventListener("blur", run);
todo.addEventListener("copy", run);
todo.addEventListener("paste", run);
todo.addEventListener("cut", run);
todo.addEventListener("select", run);

function run(e) {
  console.log(e.type);
}
