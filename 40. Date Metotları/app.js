// DATE Kullanımı

// şuan tarih neyse onu gösterir
let tarih = new Date();
console.log(tarih);

// tarihin yılını al
console.log(tarih.getYear());

// ayın kaçı olduğunu söylüyor
console.log(tarih.getDate());

// haftanın kaçıncı günü olduğunu söylüyor
console.log(tarih.getDay());

// saati almak için
console.log(tarih.getHours());

// milisaniyeyi veriyor
console.log(tarih.getMilliseconds());

// dakikasını veriyor
console.log(tarih.getMinutes());

// kaçıncı ayda olduğunu söylüyor Ocak = 0
console.log(tarih.getMonth());

// gün ay yıl olarak yazar
console.log(tarih.toLocaleDateString());

// saat dakika saniye
console.log(tarih.toLocaleTimeString());

// ikisi birlikte
console.log(tarih.toLocaleString());

// ayın gününü 2 arttırmak istiyorum
tarih.setDate(5);
console.log(tarih);

// şuanki saati 2 saat ileri almak
tarih.setHours(tarih.getHours() + 2);
console.log(tarih);
