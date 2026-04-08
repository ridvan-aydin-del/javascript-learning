converDecimalToBinary(25);
function converDecimalToBinary(number) {
  let binary = "";
  while (true) {
    binary += (number % 2).toString();
    number = Math.floor(number / 2);
    if (number == 1) {
      binary += 1;
      break;
    }
  }
  let result = reverse(binary);
  console.log("Sonuç: " + result);
}
function reverse(binary) {
  let reverseBinary = "";
  for (let i = binary.length - 1; i >= 0; i--) {
    reverseBinary += binary.chartAt(i);
  }
  return reverseBinary;
}
