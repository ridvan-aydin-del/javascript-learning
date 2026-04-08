const todoAddInput = document.querySelector("#todoName");
const todoAddButton = document.querySelector("#todoAddButton");
const todoUl = document.querySelectorAll(".list-group");
const form = document.querySelector("#todoAddForm");

runEvents();

function runEvents() {
  form.addEventListener("submit", add);
}
let todos = [];

function add(e) {
  e.preventDefault();

  console.log("Butona Basıldı");
  console.log(e.target.value);
  const todoList = document.querySelector(".list-group");
  const todo = document.createElement("li");
  const todoLink = document.createElement("a");
  const i = document.createElement("i");

  todo.className = "list-group-item d-flex justify-content-between";
  todo.innerHTML = todoAddInput.value;

  todoLink.href = "#";
  todoLink.className = "delete-item";

  i.className = "fa fa-remove";

  todoLink.appendChild(i);
  todo.appendChild(todoLink);
  todoList.appendChild(todo);

  checkLocalStorage();
  todos.push(todoAddInput.value);
  localStorage.setItem("todos", JSON.stringify(todos));
}
function checkLocalStorage() {
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
}
