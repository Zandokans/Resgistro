/**
 * Lógica de Validación (validation.js)
 */

export const validateEmail = (email) => {
    // Validación básica: que contenga @ y algo antes/después
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password) => {
    // Mínimo 8 caracteres, al menos una mayúscula y un número
    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    
    return hasMinLength && hasUppercase && hasNumber;
};

export const checkEmpty = (fields) => {
    // Verifica si algún campo está vacío o solo tiene espacios
    return Object.values(fields).some(value => value.trim() === '');
};

/**
 * Función para sanitizar texto básico (prevención XSS simple antes de textContent)
 */
export const sanitize = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};
