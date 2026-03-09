const authService = require('../services/authService');
const logger = require('../utils/logger');

const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;
        const result = await authService.login(username, password);

        if (result.success) {
            res.status(200).json({ message: 'Login successful', token: result.token });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        next(error);
    }
};

const register = async (req, res, next) => {
    try {
        const { username, password, email } = req.body;
        const result = await authService.register({ username, password, email });
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    login,
    register
};
