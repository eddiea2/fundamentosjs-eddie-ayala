/* 
  let-vs-var.js — Alcance y hoisting
  Autor: Eddie Ayala
*/

console.log("Ejemplo 1: hoisting con var");
console.log(x === undefined ? "x es undefined (hoisting)" : "x tiene valor");
var x = 10;

// console.log(y); // Descomenta para ver ReferenceError (no hay hoisting utilizable con let)
// let y = 20;

console.log("\nEjemplo 2: alcance de bloque");
if (true) {
  var a = "var => visible fuera del bloque";
  let b = "let => sólo dentro del bloque";
  const c = "const => sólo dentro del bloque";
  console.log("Dentro del bloque:", a, "|", b, "|", c);
}
console.log("Fuera del bloque (a):", a);
// console.log(b); // ReferenceError
// console.log(c); // ReferenceError

console.log("\nEjemplo 3: re-asignación");
let contador = 0;
contador += 1;
// const PI = 3.1416; // no re-asignable
// PI = 3.14; // TypeError
console.log("contador:", contador);
