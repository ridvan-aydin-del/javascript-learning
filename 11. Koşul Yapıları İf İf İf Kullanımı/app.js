// Çoklu İf Kullanımı

/*
    Ad: Boş geçilmez
    Tckn: 11 Karakterden oluşsun
*/

let ad = prompt("Adınızı Giriniz: ");
let tckn = prompt("Tckn Giriniz: ");

function kontrolEt(ad, tckn) {
  if (ad != "") {
    if (tckn.length == 11) {
      console.log("Problemsiz");
    } else {
      console.log("Tcnizi 11 hane olarka giriniz");
    }
  } else {
    console.log("Lütfen isim alanını boş bırakmayınız");
  }
}

kontrolEt(ad, tckn);
