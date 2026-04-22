import { validateEmail, validatePassword, checkEmpty } from './validation.js';

/**
 * Modelado con Objetos (Iteración 3)
 */
class User {
    constructor({ nombre, correo, direccion, password }) {
        this.nombre = nombre.trim();
        this.correo = correo.toLowerCase().trim();
        this.direccion = direccion.trim();
        this._password = password; // Se mantiene privado (por convención)
        Object.freeze(this); // Hace el objeto inmutable
    }
}

// Estado de la aplicación (Iteración 4)
const usuariosRegistrados = [];
const usuariosMap = new Map(); // Búsqueda rápida O(1)

// Elementos del DOM
const form = document.getElementById('registroForm');
const mensajeEl = document.getElementById('mensaje');
const listaEl = document.getElementById('usuariosLista');

/**
 * Muestra mensajes de estado de forma segura (textContent)
 */
const mostrarMensaje = (texto, esError = true) => {
    mensajeEl.textContent = texto;
    mensajeEl.className = esError ? 'mensaje-error' : 'mensaje-success';
};

/**
 * Renderizado Eficiente (Iteración 4)
 */
const renderizarUsuarios = () => {
    const fragment = document.createDocumentFragment();
    listaEl.innerHTML = ''; // Limpiamos la lista

    usuariosRegistrados.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-item';
        
        const nameEl = document.createElement('span');
        nameEl.className = 'name';
        nameEl.textContent = user.nombre;

        const emailEl = document.createElement('span');
        emailEl.className = 'email';
        emailEl.textContent = user.correo;

        userCard.appendChild(nameEl);
        userCard.appendChild(emailEl);
        fragment.appendChild(userCard);
    });

    listaEl.appendChild(fragment);
};

// Manejador del formulario
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Captura de datos
    const formData = {
        nombre: document.getElementById('nombre').value,
        correo: document.getElementById('correo').value,
        direccion: document.getElementById('direccion').value,
        password: document.getElementById('password').value
    };

    // Validación Básica (Paso A)
    if (checkEmpty(formData)) {
        mostrarMensaje('Todos los campos son obligatorios');
        return;
    }

    if (!validateEmail(formData.correo)) {
        mostrarMensaje('El formato del correo no es válido');
        return;
    }

    if (!validatePassword(formData.password)) {
        mostrarMensaje('La contraseña debe tener al menos 8 caracteres, una mayúscula y un número');
        return;
    }

    // Verificar si el usuario ya existe (Escalabilidad)
    if (usuariosMap.has(formData.correo.toLowerCase())) {
        mostrarMensaje('Este correo ya está registrado');
        return;
    }

    // Creación de Objeto (Paso B)
    try {
        const nuevoUsuario = new User(formData);
        
        // Almacenamiento
        usuariosRegistrados.push(nuevoUsuario);
        usuariosMap.set(nuevoUsuario.correo, nuevoUsuario);

        mostrarMensaje('¡Registro exitoso!', false);
        form.reset();
        renderizarUsuarios();
    } catch (error) {
        mostrarMensaje('Error al crear el usuario');
        console.error(error);
    }
});
