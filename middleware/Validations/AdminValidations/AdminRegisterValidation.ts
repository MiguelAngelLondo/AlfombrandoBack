import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para el registro de un nuevo administrador
export const adminRegisterValidation: ValidationChain[] = [
    check('correo_admin')
        .notEmpty().withMessage('El campo "correo_admin" es obligatorio')
        .isEmail().withMessage('El "correo_admin" debe ser un correo válido'),

    check('contrasena')
        .notEmpty().withMessage('El campo "contrasena" es obligatorio')
        .isLength({ min: 8, max: 100 }).withMessage('La contraseña debe tener entre 8 y 100 caracteres')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]+$/)
        .withMessage('La contraseña debe contener al menos una letra y un número')
];

// Middleware para manejar errores de validación
export function validateAdminRegister(req: Request, res: Response, next: NextFunction) {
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
