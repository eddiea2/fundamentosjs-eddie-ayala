/* 
  destructuracion.js — Destructuring
 
*/

// Arrays
const coordenadas = [ -78.4678, -0.1807 ]; // Quito: [long, lat]
const [longitud, latitud] = coordenadas;
console.log("Lat/Lon:", latitud, longitud);

// Valores por defecto y rest
const [primero = 0, segundo = 0, ...resto] = [10];
console.log("primero:", primero, "segundo:", segundo, "resto:", resto);

// Objetos
const restaurante = {
  nombre: "El Costeñito",
  barrio: "Barrio Nuevo",
  rating: 4.7,
  horarios: { apertura: "08:00", cierre: "18:00" }
};

const { nombre: n, rating, horarios: { apertura } } = restaurante;
console.log("Nombre:", n, "| Rating:", rating, "| Abre:", apertura);

// Renombrado y valores por defecto
const { telefono = "no registrado" } = restaurante;
console.log("Teléfono:", telefono);
