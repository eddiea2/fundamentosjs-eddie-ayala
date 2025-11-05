/* 
  callback-3.js — Evitar anidación excesiva con funciones nombradas
  Autor: Eddie Ayala
*/

function paso1(data, cb) { setTimeout(() => cb(null, data + " -> paso1"), 200); }
function paso2(data, cb) { setTimeout(() => cb(null, data + " -> paso2"), 200); }
function paso3(data, cb) { setTimeout(() => cb(null, data + " -> paso3"), 200); }

function manejarError(err) {
  if (err) console.error("Error:", err.message || err);
  return !!err;
}

function onPaso3(err, result) {
  if (manejarError(err)) return;
  console.log("Resultado final:", result);
}

function onPaso2(err, result) {
  if (manejarError(err)) return;
  paso3(result, onPaso3);
}

function onPaso1(err, result) {
  if (manejarError(err)) return;
  paso2(result, onPaso2);
}

console.log("Iniciando...");
paso1("inicio", onPaso1);
