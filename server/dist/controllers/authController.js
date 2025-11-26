"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = void 0;
const login = (req, res) => {
    const { email, password } = req.body;
    // Mock authentication
    if (email === 'admin@example.com' && password === 'password') {
        // Return a placeholder token
        res.json({ token: 'test-token' });
    }
    else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};
exports.login = login;
