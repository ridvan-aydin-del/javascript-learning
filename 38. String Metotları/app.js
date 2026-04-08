// String Sınıfının Metotları

let kurs = "Modern Web Geliştirme Kursu";
let tarih = "2022";

// charAt : verdiğin index numarasına göre karakteri dönen metot
let karakter = kurs.charAt(5);
console.log(karakter);

// concat : 2 tane string ifadeyi birleştirir
let sonuc = kurs.concat(tarih);
console.log(sonuc);

// indexOf : charAt'in tersi yani karakteri verip kaçıncı index'te olduğunu dönen metot
let indexx = kurs.indexOf("W");
console.log(indexx);

// lastIndexOf : vermiş olduğun kelimenin index'ini dönen metot
let indexxx = kurs.lastIndexOf("Kursu");
console.log(indexxx);

// trim : baştaki ve sondaki boşlukları siler
console.log(kurs.trim());

// slice : başlangıç index'ini ve bitiş index'ini veriyosun arasındakileri dönen metot
console.log(kurs.slice(7, 10));

// replace : neyi neyle değiştireyim diye soran metot
console.log(kurs.replace("Modern", "Güncel"));

// split : her bir boşluk, virgül karakterine kadar dizi yap
let dizi = kurs.split(" ");
console.log(dizi);

// startswith : bana bir değer ver onunla başlayıp başlamadığını kontrol eden metot
console.log(kurs.startsWith("M"));

// endswith : sonu şunla mı bitiyor sorusunu cevaplayan metot
console.log(kurs.endsWith("u"));
