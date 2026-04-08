// 1'den 10'a kadar
let sayac = 1;
do {
  console.log(sayac);
  sayac++;
} while (sayac <= 10);

// En az 1 kere çalışacak do'nun içindeki kod
let yas = 23;
do {
  console.log("Ehliyeti alabilirsiniz");
} while (yas > 25);

// 1'den 20'ye kadar olan tek sayıların toplamı
let sayac1 = 1;
let toplam = 0;
do {
  if (sayac1 % 2 == 1) {
    toplam += sayac1;
  }
  sayac1++;
} while (sayaca <= 20);
console.log(toplam);
