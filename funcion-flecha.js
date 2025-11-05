/* 
  funcion-flecha.js — Arrow functions
  
*/

// Sintaxis básica
const cuadrado = x => x * x;
const suma = (a, b) => a + b;
const saluda = nombre => `Hola, ${nombre}`;

console.log("cuadrado(6):", cuadrado(6));
console.log("suma(2,3):", suma(2,3));
console.log(saluda("Eddie"));

// Retorno de objeto
const crearUsuario = (id, nombre) => ({ id, nombre, activo: true });
console.log("Usuario:", crearUsuario(1, "Eddie"));

// 'this' en flechas: hereda del contexto léxico
const objeto = {
  id: 99,
  normal() {
    setTimeout(function() {
      // En funciones normales, 'this' depende de cómo se llama; aquí es global/undefined en modo estricto.
      console.log("normal => this.id:", this && this.id);
    }, 0);
  },
  flecha() {
    setTimeout(() => {
      // En arrow, 'this' es el del contexto donde se definió (el propio objeto en este método).
      console.log("flecha => this.id:", this.id);
    }, 0);
  }
};

objeto.normal();
objeto.flecha();
