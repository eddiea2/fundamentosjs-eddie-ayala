/* 
  app.js — Fundamentos de JavaScript

  Descripción: Tipos, variables, operaciones básicas y funciones.
*/

// Tipos primitivos
const numero = 42;
const texto = "Hola JS";
const booleano = true;
const nulo = null;
let indefinido; // undefined

console.log("Tipos:");
console.log(typeof numero, numero);
console.log(typeof texto, texto);
console.log(typeof booleano, booleano);
console.log("null typeof =>", typeof nulo, nulo);
console.log("undefined typeof =>", typeof indefinido, indefinido);

// Objetos y arrays
const persona = { nombre: "Eddie", edad: 24, activo: true };
const frutas = ["manzana", "banana", "uva"];

console.log("\nObjeto persona:", persona);
console.log("Array frutas:", frutas);

// Funciones
function saludar(nombre) {
  return `Hola, ${nombre}!`;
}

const sumar = (a, b) => a + b;

console.log("\nFunciones:");
console.log(saludar(persona.nombre));
console.log("2 + 3 =", sumar(2, 3));
