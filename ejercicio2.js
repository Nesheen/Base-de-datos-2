const fs = require('fs');

const archivo = 'datos.txt';
const contenido = `Nombre: Neyén Bianchi
Edad: 20
Carrera: Programación`;

fs.writeFileSync(archivo, contenido);
console.log('Archivo creado y escrito.');

console.log('\nContenido leído:');
console.log(fs.readFileSync(archivo, 'utf-8'));

fs.appendFileSync(archivo, `\nFecha de modificación: ${new Date().toISOString().replace('T', ' ').split('.')[0]}`);
console.log('\nFecha agregada.');

fs.renameSync(archivo, 'informacion.txt');
console.log('Archivo renombrado a informacion.txt.');

setTimeout(() => {
  fs.unlinkSync('informacion.txt');
  console.log('Archivo eliminado después de 10 segundos.');
}, 10000);
