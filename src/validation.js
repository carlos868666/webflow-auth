// Validation utilities
function validateEmail(email) {
    return email.includes('@');
}
<<<<<<< HEAD
function sanitizeInput(input) {
    return input.replace(/[<>]/g, '');  // защита от XSS
=======

function validatePassword(password) {
    return password.length >= 8;
>>>>>>> 390f628 (Add password validation)
}

function sanitizeInput(input) {
    return input.replace(/[<>]/g, '');  // защита от XSS
}

module.exports = { validateEmail, validatePassword, sanitizeInput };
