// ATM Uygulaması
/*
1-Bakiye Görüntüleme
2-Para Çekme
3-Para Yatırma
4-Çıkış
*/
let yeniSatir = " \n";
let bakiye = 1000;
let metin =
  "1- Bakiye Görüntüleme" +
  yeniSatir +
  "2- Para Çekme" +
  yeniSatir +
  "3- Para Yatırma" +
  yeniSatir +
  "4- Çıkış" +
  yeniSatir +
  "Lütfen bir değer giriniz";
let secim = prompt(metin);
switch (metin) {
  case "1":
    alert("Bakiyeniz: " + bakiye);
    break;
  case "2":
    let cekilecekTutar = Number(prompt("Çekmek istediğiniz Tutar: "));
    if (cekilecekTutar < bakiye) {
      bakiye = bakiye - cekilecekTutar;
      alert("Kalan bakiye: " + bakiye);
    } else {
      alert("Bakiyenizden fazla para çekemezsiniz" + yeniSatir + bakiye);
    }
    break;
  case "3":
    let yatiralicakTutar = Number(prompt("Yatıralacak Tutar Giriniz: "));
    bakiye = bakiye + yatiralicakTutar;
    alert("Güncel bakiyeniz: " + bakiye);
    break;
  case "4":
    console.log("Sistemden çıkılmıştır");
    break;
  default:
    console.log("Geçerli değer giriniz.");
    break;
}
