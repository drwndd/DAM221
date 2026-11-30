
import { getDatabase } from '../database/database';

// Obtener todos los usuarios
export async function obtenerUsuarios() {

  const db = await getDatabase();

  return await db.getAllAsync(
    'SELECT * FROM usuarios ORDER BY id DESC'
  );
}


// Obtener un usuario por su ID
export async function obtenerUsuarioPorId(id) {

  const db = await getDatabase();

  return await db.getFirstAsync(
    'SELECT * FROM usuarios WHERE id = ?',
    [id]
  );
}


// Insertar usuario
export async function insertarUsuario(nombre, edad) {

  const db = await getDatabase();

  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );

  return resultado.lastInsertRowId;
}


// Actualizar usuario
export async function actualizarUsuario(id, nombre, edad) {

  const db = await getDatabase();

  return await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, id]
  );
}


// Eliminar usuario
export async function eliminarUsuario(id) {

  const db = await getDatabase();

  return await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?',
    [id]
  );
}
