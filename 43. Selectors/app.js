// Selectors (Seçiciler) - Style Özellikleri
// classname, id, tag

// getElementById : id'ye göre elementi yakalar

const button = document.getElementById("todoAddButton");

console.log(button);
console.log(button.id);
console.log(button.className);

const classListesi = button.classList; // array olarak class listesini döner (btn, mt-4 vs.)
console.log(classListesi);

let buttonText = button.textContent; // içindeki yazıyı alır
let buttonText2 = button.innerHTML; // içindeki yazıyı alır
console.log(buttonText);

button.textContent = "<br>Todo Ekleyin</br>"; // textContent html etiketini okumaz direkt yazar
button.innerHTML = "<br>Todo Ekleyin</br>"; // innerHtml html etiketini okur

// getElementByClass : class ismine göre elementi yakalar

const todoList = document.getElementsByClassName("list-group-item");
console.log(todoList);

// getElementByTagName : etiket ismine göre yakalar
const forms = document.getElementsByTagName("form");
forms.forEach(function (form) {
  console.log(form);
});
console.log(forms);

const todoLi = document.getElementsByTagName("li");
console.log(todoLi);

// getElementById - getElementByClassName - getElementByTagName
// querySelector - querySelectorAll

const clearButton = document.querySelector("#todoClearButton"); // aynı css'teki gibi # id'ye göre . className'e göre
console.log(clearButton);
// querySelectorAll metodu birden fazla kullanıldıysa id,className vs. hepsini yakalamak için kullanılır querySelector kodda ilk karşılaştığını yakalar. Parantezden sonra köşeli parantez açıp içine sayı yazılırsa onu yakalar
