const fs = require('fs');

const [,, archivo, palabra] = process.argv;
if (!archivo || !palabra) {
  console.log('Uso: node ejercicio4.js archivo.txt palabra');
  process.exit();
}

if (!fs.existsSync(archivo)) {
  console.log(`El archivo "${archivo}" no existe.`);
  process.exit();
}

const texto = fs.readFileSync(archivo, 'utf-8').toLowerCase();
const conteo = (texto.match(new RegExp(palabra.toLowerCase(), 'g')) || []).length;

console.log(`La palabra "${palabra}" aparece ${conteo} veces en el archivo "${archivo}".`);
