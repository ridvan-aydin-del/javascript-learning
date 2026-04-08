// Arrow Function
const yazdir = () => {
  console.log("Merhaba");
};
yazdir();

const isim = (firstName, lastName) => {
  console.log("Merhaba", firstName, lastName);
};
isim("Rıdvan", "Aydın");

const kupAl = (x) => {
  return x * x * x;
};
console.log("Değer: ", kupAl(3));
