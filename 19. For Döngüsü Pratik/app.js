//1'den 10'a kadar yazma
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
//1'den 10'a kadar olan çiftleri yazma
for (let i = 0; i <= 10; i = i + 2) {
  console.log(i);
}
//Teklerde Rıdvan Çiftlerde Naber
for (let i = 1; i <= 10; i++) {
  if (i % 2 == 1) {
    console.log("Rıdvan");
  } else {
    console.log("Naber");
  }
}
//50'den 1'e kadar gitsin ve toplamlarını yazsın
let toplam = 0;
for (let i = 50; i >= 1; i--) {
  toplam += i;
  console.log(i);
}
console.log(toplam);
