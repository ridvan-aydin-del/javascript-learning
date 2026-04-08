// Callback Nedir ?
// Bir fonksiyonu bir fonksiyona parametre geçerek senkrona çevirir.

function getName(callback) {
  setTimeout(() => {
    console.log("Rıdvan");
    callback();
  }, 1000);
}
function getSurname() {
  setTimeout(() => {
    console.log("Aydın");
  }, 500);
}
getName(getSurname);
