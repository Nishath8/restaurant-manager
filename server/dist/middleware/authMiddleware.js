"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        // Simple check for "test-token" as requested
        if (token === 'test-token') {
            next();
        }
        else {
            res.sendStatus(403); // Forbidden
        }
    }
    else {
        res.sendStatus(401); // Unauthorized
    }
};
exports.authenticate = authenticate;
