// Mükemmel Sayı Uygulaması
// 6 - 28 - 496
// 6 = 1,2,3,6 = 12 = 6*2

function isPerfectNumber(sayi) {
  let toplam = 0;
  for (let i = 2; i < sayi / 2; i++) {
    if (number % i == 0) {
      toplam += i;
    }
  }
  toplam += 1 + sayi;
  if (toplam == sayi * 2) {
    console.log("Mükemmel Sayıdır");
  } else {
    console.log("Mükemmel Sayı Değildir");
  }
}
isPerfectNumber(6);
