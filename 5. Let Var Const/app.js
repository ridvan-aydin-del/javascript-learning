// Var - Let - Const

// Var: Function Scope her zaman -- Ram bellekte fazla yer kaplar

// Let/Const: Block scope özelliğine sahip

/*function selamVer() {
  var selam = "Herkese Selam";
  if (true) {
    console.log(selam);
  }
}
selamVer();*/

//Bu alt kısım çalışıyor
/*var a = 5;
var a = 10;
console.log(a);*/

//Bu alt kısım çalışmıyor
/*
let a = 10;
let a = 20;
*/

// Let ve Const arasındaki fark ne?
// Const : sabit değişmez

// Çalışmaz
/*const a = 10;
a = 20;*/

// Çalışır
/*let a = 20;
a = 30;*/

// Çalışır
/*
 const user = {
    name:"Rıdvan",
    password:"123"
 }
 user.name = "Rıdvan Aydın"
 */

// Çalışmaz
/*
 const user = {
    name:"Rıdvan",
    password:"123"
 }
 user = {}
*/

// Çalışır
/*
 let user = {
    name:"Rıdvan",
    password:"123"
 }
  user = {}

*/
