/* 
  template-literales.js — Template literals
  Autor: Eddie Ayala
*/

const nombre = "Eddie";
const productos = 3;
const precio = 4.5;
const total = productos * precio;

const ticket = `Hola, ${nombre}.
Compraste ${productos} producto(s) a ${precio} c/u.
Total: ${total.toFixed(2)} USD`;

console.log(ticket);

// Expresiones embebidas
const a = 5, b = 8;
console.log(`Suma: ${a + b}, Comparación: ${a < b ? "a<b" : "a>=b"}`);

// Multilínea real
const poema = `
Rosas rojas en la mesa,
JS corre con destreza,
y con backticks sin sorpresa,
la cadena no tropieza.
`;
console.log(poema.trim());
