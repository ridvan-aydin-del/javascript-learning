// For in - For of Döngüleri
let names = ["Enes", "Ali", "Rıdvan"];
names.forEach((name) => {
  console.log(name);
});

for (let name in names) {
  // İndex numarasını verir. in = index aklında böyle tut
  console.log(name);
}

for (let isim of names) {
  // Değeri verir
  console.log(isim);
}
