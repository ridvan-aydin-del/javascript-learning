// Vücut Kitle Endeksi

let boy = prompt("Boyunuzu Giriniz: ");
let boyunMetreCinsi = boy / 100;
let kilo = prompt("Kilonuzu Giriniz: ");
let sonuc = kilo / (boyunMetreCinsi * boyunMetreCinsi);
if (sonuc < 18.5) {
  console.log("Zayıf");
}
if ((sonuc > 18.5) & (sonuc < 24.9)) {
  console.log("Sağlıklı");
}
if ((sonuc > 25) & (sonuc < 29.9)) {
  console.log("Şişman");
}
if ((sonuc > 30) & (sonuc < 39.9)) {
  console.log("Obez");
}
if (sonuc > 40) {
  console.log("Aşırı Obez (Morbid Obez)");
}
