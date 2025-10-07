const fs = require('fs');

const log = 'log.txt';
const fecha = () => `[${new Date().toISOString().replace('T', ' ').split('.')[0]}]`;

fs.appendFileSync(log, `${fecha()} - Inicio del programa\n`);
console.log('Inicio del programa');

fs.appendFileSync(log, `${fecha()} - Ejecutando tarea...\n`);
console.log('Ejecutando tarea...');

setTimeout(() => {
  fs.appendFileSync(log, `${fecha()} - Tarea completada\n`);
  console.log('Tarea completada');
}, 5000);
