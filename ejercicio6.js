const fs = require('fs');

const dir = 'logs';
const archivo = `${dir}/app.log`;
const fecha = () => `[${new Date().toISOString().replace('T', ' ').split('.')[0]}]`;

if (!fs.existsSync(dir)) fs.mkdirSync(dir);

fs.appendFileSync(archivo, `${fecha()} - Ejecución exitosa\n`);
console.log('Ejecución registrada en app.log');

const lineas = fs.readFileSync(archivo, 'utf-8').trim().split('\n');
const ultimas = lineas.slice(-5);
console.log('\nÚltimas 5 ejecuciones:\n');
ultimas.forEach(l => console.log(l));
