// Spread Operatörü ...
let numbers = [10, 20, 30, 40];
function add(a, b, c, d) {
  console.log(a + b + c + d);
}
// Eski Yöntem
add(numbers[0], numbers[1], numbers[2], numbers[3]);
// Yeni Yöntem
add(...numbers);

const diller1 = ["Java", "Php"];
const diller2 = ["JavaScript", "C#", ...diller1];

const sayilar = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let [a, b, ...kalanSayilar] = sayilar;

const array1 = ["ali", "veli", "mehmet"];
const array2 = [...array1];
