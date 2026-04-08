// Asal Sayı Bulma
let sayi = 13;
let sonuc = true;
for (let i = 2; i <= Math.floor(sayi / 2); i++) {
  if (sayi % i == 0) {
    sonuc = false;
    break;
  }
}
if (sonuc) {
  alert(sayi + " Sayı Asaldır");
} else {
  alert(sayi + " Sayı Asal Değil");
}
