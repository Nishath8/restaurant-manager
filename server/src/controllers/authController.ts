import { Request, Response } from 'express';

export const login = (req: Request, res: Response) => {
    const { email, password } = req.body;

    // Mock authentication
    if (email === 'admin@example.com' && password === 'password') {
        // Return a placeholder token
        res.json({ token: 'test-token' });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};
