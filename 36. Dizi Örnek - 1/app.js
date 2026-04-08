let urun1 = {
  isim: "Acer v1",
  kategori: "Teknoloji",
  fiyat: 6000,
};
let urun2 = {
  isim: "Acer v2",
  kategori: "Teknoloji",
  fiyat: 8000,
};
let urun3 = {
  isim: "Acer v3",
  kategori: "Teknoloji",
  fiyat: 10000,
};
let urun4 = {
  isim: "Lenovo v1",
  kategori: "Teknoloji",
  fiyat: 7000,
};
let urun5 = {
  isim: "Lenovo v2",
  kategori: "Teknoloji",
  fiyat: 6500,
};

let urunler = [urun1, urun2, urun3, urun4, urun5];
let kullaniciUrunIsmi = prompt("Bir ürün ismi giriniz: ");
let filtreliUrunler = [];

function filtreliUrunleriDoldur(urunler) {
  urunler.forEach(function (urun) {
    if (urun.isim.toUpperCase().includes(kullaniciUrunIsmi.toUpperCase(), 0)) {
      filtreliUrunler.push(urun);
    }
  });
}
filtreliUrunleriDoldur(urunler);

function filtreliUrunleriYazdir(urunler) {
  urunler.forEach(function (urun) {
    console.log("---------------------------------------------");
    console.log("|" + urun.isim + "|" + urun.fiyat + "|" + urun.kategori);
    console.log("---------------------------------------------");
  });
}

filtreliUrunleriYazdir(filtreliUrunler);
