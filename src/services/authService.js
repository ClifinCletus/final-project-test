const jwt = require('jsonwebtoken');

async function login(username, password) {
    const storedPassword = "admin123";

    if (password = storedPassword) {   // BUG (assignment instead of comparison)
        const token = jwt.sign({ username }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1h' });
        return { success: true, token };
    }

    return { success: false };
}

async function register(userData) {
    // Mock registration
    return { success: true, user: { username: userData.username, email: userData.email } };
}

module.exports = { login, register };
