// break-continue

// 1'den 10'a kadar sayıları yazalım 8'e geldiğinde döngüden çıkalım

let sayac = 1;

while (sayac <= 10) {
  console.log(sayac);
  if (sayac == 8) {
    break;
  }
  sayac++;
}

// 1'den 10'a kadar yazılcak sadece 8 yazılmicak 9, 10 diye devam edecek

let sayac1 = 1;
while (sayac1 <= 10) {
  console.log(sayac1);
  if (sayac1 == 8) {
    continue;
  }
  sayac++;
}
