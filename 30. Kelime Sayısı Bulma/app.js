// Kelime Sayısı Bulma Uygulaması

let metin = "Şuanda İstanbul'da JavaScript Eğitimi İzliyorum.";
let harf = prompt("Harfi Giriniz: ");
function bul(harf) {
  for (let i = 0; i < metin.length; i++) {
    toplam = 0;
    if (metin.charAt(i).toLowerCase === harf.toLowerCase()) {
      toplam += 1;
    }
  }
  return toplam;
}
let sonuc = bul(harf);
alert("Harf Sayısı: " + sonuc);
