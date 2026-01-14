import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para el registro de una nueva marca
export const brandRegisterValidation: ValidationChain[] = [
    check('marca')
        .notEmpty().withMessage('El campo "marca" es obligatorio')
        .isLength({ min: 2, max: 100 }).withMessage('La marca debe tener entre 2 y 100 caracteres')
        .matches(/^[a-zA-Z0-9\sáéíóúÁÉÍÓÚñÑ-]+$/)
        .withMessage('La marca solo puede contener letras, números, espacios y guiones'),
];

// Middleware para manejar errores de validación
export function validateBrandRegister(req: Request, res: Response, next: NextFunction) {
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
