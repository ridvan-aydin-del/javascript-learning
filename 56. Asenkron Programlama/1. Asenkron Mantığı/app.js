/*
JAVASCRIPT SENKRON ÇALIŞAN BİR YAZILIM DİLİDİR (kodları yukarıdan aşşağıya doğru okur)

Asenkron çalışanlar
1- Timing
2- Event(olay)
3- HTTP İstekleri
*/
console.log("Enes");
setTimeout(() => {
  console.log("Süre doldu ve çalıştı");
}, 1000);
setTimeout(() => {
  console.log("500 ms doldu ve çalıştı");
}, 500);
console.log("Bayram");
// İlk Enes yazdı sonra Bayram yazdı 500 milisaniye sonra 500 ms doldu ve çalıştı 1 saniye geçtikten sonra Süre doldu ve çalıştı yazdı
// Süreler aynı anda başladığı için 500 milisaniye sonra 2. setTimeout çalıştı diğerinin süresi 1 saniye olduğu için 1 saniyeye 500 milisaniye kalmıştı yani 500 milisaniye sonra ilki çalışacak (burada anlatmak istediğim sürelerin aynı anda başlaması)

// Callback - Promise - Async & Await
// Asenkron yapıları senkrona çevirir
