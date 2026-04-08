// Map -> key(anahtar) value(değer)
const map1 = new Map();
// SET
map1.set(34, "İstanbul");
map1.set(35, "İzmir");
map1.set(06, "Ankara");

// GET
console.log(map1.get(06));

// SIZE
console.log(map1.size);

// DELETE
let value = map1.delete(34); // Boolean değer dönen

// HAS (bir map'in içersinde bu değer var mı)
console.log(map1.has(34)); // Boolean değer dönen

// For of ile map üzerinde dönebiliriz
for (let [key, value] of map1) {
  console.log(key, value);
}

// KEYS (key değerlerini döner (34,35,06))
const keys = map1.keys();
console.log(keys);

// VALUES (value değerlerini döner (istanbul,izmir,ankara))
for (let value of map1.values()) {
  console.log(value);
}

// MAP'TEN ARRAY'E ÇEVİRMEK
const array = Array.from(map1);
array.forEach((value) => {
  console.log(value);
});

// ARRAY'İ MAP'E ÇEVİRMEK
const array2 = [
  [34, "İstanbul"],
  [35, "İzmir"],
  [06, "Ankara"],
];

const myMap = new Map(array2);
console.log(myMap);
