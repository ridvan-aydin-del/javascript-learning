// Dinamik Olarak Element Oluşturmak

const cardBody = document.querySelectorAll(".card-body")[1];
const link = document.createElement("a");
link.id = "goBlogWebsite";
link.className = "btn btn-dark btn-sm mt-3";
link.href = "https://www.google.com";
link.target = "_blank";
link.innerHTML = "Website";
cardBody.appendChild(link);
console.log(link);

const todoList = document.querySelector(".list-group");
const todo = document.createElement("li");
const todoLink = document.createElement("a");
const i = document.createElement("i");

todo.className = "list-group-item d-flex justify-content-between";
todo.innerHTML = "Todo 5";

todoLink.href = "#";
todoLink.className = "delete-item";

i.className = "fa fa-remove";

todoLink.appendChild(i);
todo.appendChild(todoLink);
todoList.appendChild(todo);
