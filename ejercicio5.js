const fs = require('fs');

const [,, origen, destino] = process.argv;
if (!origen || !destino) {
  console.log('Uso: node ejercicio5.js origen.txt destino.txt');
  process.exit();
}

if (!fs.existsSync(origen)) {
  console.log(`El archivo "${origen}" no existe.`);
  process.exit();
}

fs.copyFileSync(origen, destino);
console.log(`Archivo copiado de "${origen}" a "${destino}".`);
