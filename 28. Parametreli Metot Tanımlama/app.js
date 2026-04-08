// Parametreli Metot Tanımlama
function yazdir(isim, soyisim) {
  console.log(isim + " " + soyisim);
}
yazdir("Rıdvan", "Aydın");

function cube(sayi) {
  console.log(sayi * sayi * sayi);
}
cube(5);

let yas = Number(prompt("Yaşınızı giriniz: "));
function kontrolEt(yas) {
  if (yas > 18) {
    console.log("Ehliyeti Alabilirsiniz");
  } else {
    console.log("Ehliyet Alamazsınız");
  }
}
kontrolEt(yas);
