import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para el registro de una nueva categoría
export const categoryRegisterValidation: ValidationChain[] = [
    check('nombre')
        .notEmpty().withMessage('El campo "nombre" es obligatorio')
        .isLength({ min: 2, max: 100 }).withMessage('El nombre debe tener entre 2 y 100 caracteres')
        .matches(/^[a-zA-ZÁÉÍÓÚáéíóúñÑ0-9\s]+$/)
        .withMessage('El nombre solo puede contener letras, números y espacios')
];

// Middleware para manejar errores de validación
export function validateCategoryRegister(req: Request, res: Response, next: NextFunction) {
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
