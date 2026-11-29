import type { Request, Response } from 'express';

class AuthController {
    public async login(req: Request, res: Response) {
        const { email, password,role} = req.body || {};
        
        return res.status(200).json({
            token: "fake-jwt-token",
            user:{
                name: role == "admin" ? "Administrador" : "Padrão",
                email: email,
                role: role,
            },
        });
    }
}