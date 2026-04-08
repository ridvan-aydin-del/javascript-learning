// Binary to Decimal  İkilik sayıyı onluk sayıya çevirme

let binary = "1011";
function convertBinarytoDecimal(binary) {
  let toplam = 0;
  let ust = 0;
  for (let i = binary.length - 1; i >= 0; i--) {
    if (Number(binary.charAt(i)) != 0) {
      toplam += Number(binary.charAt(i)) * Math.pow(2, ust);
    }
    ust++;
  }
  console.log("Sonuc: " + toplam);
}
convertBinarytoDecimal(binary);
