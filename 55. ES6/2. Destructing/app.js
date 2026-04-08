// Destructing Function
let langs = ["C#", "C++", "JS"];
let lang1, lang2, lang3;
[lang1, lang2, lang3] = langs;

const hesapla = (a, b) => {
  const topla = a + b;
  const cikar = a - b;
  const carp = a * b;
  const bol = a / b;

  const dizi = [topla, cikar, carp, bol];
  return dizi;
};
let [a, b, c, d] = hesapla(10, 2);
console.log(a, b, c, d);

const person = {
  firstName: "Rıdvan",
  lastName: "Aydın",
  salary: 100000,
  age: 21,
};
let { firstName: isim, lastName, salary, age } = person; // Array ise [] Obje ise {} ile yapman lazım direkt person'a ataması içinde objenin içindeki isimlerle çağırırsan olur. iki nokta koyup değişken ismi verirsen istediğin adla kullanabilirsin
console.log(firstName, lastName, salary, age);
