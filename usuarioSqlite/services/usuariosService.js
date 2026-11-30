
import {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  insertarUsuario,
  actualizarUsuario,
  eliminarUsuario
} from '../repositories/usuariosRepository';


// Consultar todos los usuarios
export async function listarUsuarios() {
  return await obtenerUsuarios();
}


// Consultar un usuario
export async function consultarUsuario(id) {
  return await obtenerUsuarioPorId(Number(id));
}


// Registrar usuario
export async function registrarUsuario(nombre, edad) {

  if (!nombre || nombre.trim() === '') {
    throw new Error('El nombre es obligatorio');
  }

  if (!edad || isNaN(Number(edad)) || Number(edad) <= 0) {
    throw new Error('Ingresa una edad válida');
  }

  return await insertarUsuario(
    nombre.trim(),
    Number(edad)
  );
}


// Actualizar usuario
export async function modificarUsuario(id, nombre, edad) {

  if (!nombre || nombre.trim() === '') {
    throw new Error('El nombre es obligatorio');
  }

  if (!edad || isNaN(Number(edad)) || Number(edad) <= 0) {
    throw new Error('Ingresa una edad válida');
  }

  return await actualizarUsuario(
    Number(id),
    nombre.trim(),
    Number(edad)
  );
}


// Eliminar usuario
export async function borrarUsuario(id) {
  return await eliminarUsuario(Number(id));
}
