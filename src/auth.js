// Authentication module
function login(username, password) {
    if (checkCredentials(username, password)) {
        return { success: true, token: 'abc123' };
    }
    return { success: false };
}

function checkCredentials(username, password) {
    return username && password;
}

module.exports = { login };
