// Session Storage Kullanımı

// Değer Ekleme
sessionStorage.setItem("350", "Enes");
sessionStorage.setItem("216", "Yasin");
sessionStorage.setItem("154", "Yakup");

// Değer Silme
sessionStorage.removeItem("154");

// Değer Almak
let value = sessionStorage.getItem("216");
console.log(value);

// Hepsini silme
sessionStorage.clear();

// Her zaman string döner

// Session Storage - Array Yazdırma
let names = ["Ali", "Fatma"];
sessionStorage.setItem("names", names);

// Array olarak kaydetme ve alma
let jobs = ["Memur", "Polis"];
sessionStorage.setItem("jobs", JSON.stringify(jobs));
let value2 = JSON.parse(sessionStorage.getItem("jobs"));
value2.array.forEach(function (job) {
  console.log(job);
});

// Session Storage tarayıcı kapandığında değerler gider
// Local Storage tarayıcı kapandığında değerler durur
