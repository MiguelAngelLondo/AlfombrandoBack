import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para el login de administrador
export const adminLoginValidation: ValidationChain[] = [
    check('correo_admin')
        .notEmpty().withMessage('El campo "correo_admin" es obligatorio')
        .isEmail().withMessage('El "correo_admin" debe ser un correo válido'),

    check('contrasena')
        .notEmpty().withMessage('El campo "contrasena" es obligatorio')
        .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres')
];

// Middleware para manejar errores de validación
export function validateAdminLogin(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ 
            status: 'error', 
            message: 'Errores de validación',
            errors: errors.array() 
        });
    }
    next();
}
