const fs = require('fs');
const archivo = 'contactos.json';

if (!fs.existsSync(archivo)) fs.writeFileSync(archivo, JSON.stringify([{ nombre: "Juan Pérez", telefono: "123-456-7890", email: "juan@example.com" }], null, 2));

function leerContactos() {
  return JSON.parse(fs.readFileSync(archivo, 'utf-8'));
}

function guardarContactos(contactos) {
  fs.writeFileSync(archivo, JSON.stringify(contactos, null, 2));
}

function agregarContacto(nombre, telefono, email) {
  const contactos = leerContactos();
  contactos.push({ nombre, telefono, email });
  guardarContactos(contactos);
  console.log('Contacto agregado.');
}

function mostrarContactos() {
  console.log('\nLista de contactos:');
  console.table(leerContactos());
}

function eliminarContacto(nombre) {
  const contactos = leerContactos().filter(c => c.nombre !== nombre);
  guardarContactos(contactos);
  console.log(`Contacto "${nombre}" eliminado.`);
}

agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com');
mostrarContactos();
eliminarContacto('Juan Pérez');
mostrarContactos();
