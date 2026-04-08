// 1'den 10'a kadar
let sayac = 1;
while (sayac <= 10) {
  console.log(sayac);
  sayac++;
}
// 1'den 10'a kadar çiftleri ve tekleri
let sayac1 = 0;
while (sayac1 <= 10) {
  if (sayac1 % 2 == 0) {
    console.log(sayac1);
  }
  sayac1++;
}
// While-True
let sayac2 = 1;
while (true) {
  console.log(sayac2);
  if (sayac2 == 7) {
    break;
  }
  sayac2++;
}
