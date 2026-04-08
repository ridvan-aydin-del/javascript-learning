// HTML Elementleri Üzerinde Gezinme
const todo = document.querySelector(".list-group-item ");
const todoList = document.querySelector(".list-group");
const card = document.getElementsByClassName("card")[0];
const row = document.querySelector(".row");
let value;

// Anneden çocuklara erişmek
value = todoList;
value = todoList.children[0];
value = todoList.children[3].textContent = "değişti";
value = Array.from(todoList.children);
/*value.forEach(function (todo) {
  console.log(todo.textContent);
});*/

// Çocuktan anneye erişmek
value = todo;
value = todo.parentElement.parentElement;

// Kardeşler arasında erişim
value = todo;
value = todo.nextElementSibling.nextElementSibling; // previousElementSibling önceki kardeşe gider

value = row.children[0].children[3].children[2].children[2];
value.style.color = "white";
value.textContent = "Todo 3 Değişti";
value.style.backgroundColor = "black";
console.log(value);
