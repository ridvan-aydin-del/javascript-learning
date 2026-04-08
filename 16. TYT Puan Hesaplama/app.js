/*
    ? Sorular
    1-Türkçe 40
    2-Matematik 40
    3-Sosyal Bilimler 20
    4-Fen Bilimleri 20
    ->100 Puan ÖSYM Veriyor
    ->Okul Puanı Max 60 Veriyor
*/
let turkceDogru,
  turkceYanlis = 0;
let matematikDogru,
  matematikYanlis = 0;
let sosyalDogru,
  sosyalYanlis = 0;
let fenDogru,
  fenYanlis = 0;
let puan = 0;
let okulPuani = 0;
let yeniSatir = "\n";
let mesaj =
  "TYT Puan Hesaplama Uygulamasına Hoşgeldiniz !" +
  yeniSatir +
  "1-Puan Hesapla" +
  yeniSatir +
  "2-Çıkış Yap";

let secim = prompt(mesaj);

switch (secim) {
  case "1":
    okulPuani = Number(prompt("Okul Puanınızı Giriniz: "));

    turkceDogru = Number(prompt("Türkçe Doğru Sayısı: "));
    turkceYanlis = Number(prompt("Türkçe Yanlış Sayısı: "));

    matematikDogru = Number(prompt("Matematik Doğru Sayısı: "));
    matematikYanlis = Number(prompt("Matematik Yanlış Sayısı: "));

    sosyalDogru = Number(prompt("Sosyal Doğru Sayısı: "));
    sosyalYanlis = Number(prompt("Sosyal Yanlış Sayısı: "));

    fenDogru = Number(prompt("Fen Doğru Sayısı: "));
    fenYanlis = Number(prompt("Fen Yanlış Sayısı: "));

    let dogruSayisi = turkceDogru + matematikDogru + sosyalDogru + fenDogru;
    let yanlisSayisi =
      turkceYanlis + matematikYanlis + sosyalYanlis + fenYanlis;
    let kalanDogruSayisi = dogruSayisi - yanlisSayisi / 4;
    puan = kalanDogruSayisi * 4 + 100 + okulPuani;
    alert("TYT Puanınız: " + puan);
    break;
  case "2":
    console.log("Çıkış Yapılıyor.");
    break;
  default:
    console.log("Geçerli Değer Giriniz");
    break;
}
