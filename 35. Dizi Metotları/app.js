// Dizinin Metotları

// push : dizinin sonuna değer ekler
let arabalar = ["bmw", "toyota", "ford"];
console.log(arabalar.length);
arabalar.push("opel");
console.log(arabalar);

// unshift : dizinin başına değer ekler
arabalar.unshift("opel");
console.log(arabalar);

// pop : en sondaki elemanı siler
arabalar.pop();
console.log(arabalar);

// shift : ilk baştaki elemanı siler
arabalar.shift();
console.log(arabalar);

// splice : istediğin yerdekini siler istediğin yere ekler
arabalar.shift(1, 0, "opel"); // 1: 1. index'e 0: silinecek değer "opel": eklemek istediğini buraya yazıyorsun

// toString : array'i string'e çevirir
console.log(typeof arabalar);
let stringArabalar = arabalar.toString();
console.log(stringArabalar);

// join : istediğin karakteri aralarını ekleyip array'i string'e çevirir
let joinArabalar = arabalar.join("-");
console.log(joinArabalar);

// concat : array'leri birleştirmek için kullanılır
let arabalar2 = ["hundai", "tofaş"];
arabalar.concat(arabalar2);

// slice : array'i istediğin yerden bölüp yeni array geriye döndürür
console.log(arabalar);
let ayriDizi = arabalar.slice(2);
console.log(ayriDizi);

// reverse : array'i ters çevirir ve döner
console.log(arabalar);
let tersArabalar = arabalar.reverse();
console.log(tersArabalar);

// includes : değer verilip var mı yok mu bilgisi döner (boolean)
let sonuc = arabalar.includes("ford");
