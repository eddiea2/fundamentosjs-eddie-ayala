/* 
  callback.js — Callbacks y patrón error-first

*/

// Simula una operación asíncrona (por ejemplo, leer de BD o API)
function obtenerUsuario(id, callback) {
  setTimeout(() => {
    if (typeof id !== "number") return callback(new Error("ID inválido"));
    const usuario = { id, nombre: "Usuario " + id };
    callback(null, usuario); // (error, resultado)
  }, 300);
}

obtenerUsuario(7, (err, user) => {
  if (err) return console.error("Error:", err.message);
  console.log("Usuario recibido:", user);
});

obtenerUsuario("x", (err) => {
  if (err) console.log("Manejo de error:", err.message);
});
