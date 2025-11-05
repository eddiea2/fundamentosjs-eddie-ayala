/* 
  callback-2.js — Encadenamiento de callbacks (callback hell)

*/

function paso1(data, cb) {
  setTimeout(() => cb(null, data + " -> paso1"), 200);
}
function paso2(data, cb) {
  setTimeout(() => cb(null, data + " -> paso2"), 200);
}
function paso3(data, cb) {
  setTimeout(() => cb(null, data + " -> paso3"), 200);
}

console.log("Iniciando...");
paso1("inicio", (e1, r1) => {
  if (e1) return console.error(e1);
  paso2(r1, (e2, r2) => {
    if (e2) return console.error(e2);
    paso3(r2, (e3, r3) => {
      if (e3) return console.error(e3);
      console.log("Resultado final:", r3);
    });
  });
});
