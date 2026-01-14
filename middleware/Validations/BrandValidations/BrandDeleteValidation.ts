// src/validators/brandDeleteValidation.ts
import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para eliminar una marca por ID o nombre
export const brandDeleteValidation: ValidationChain[] = [
    check('id_marca')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('marca')
        .optional()
        .isString().withMessage('La marca debe ser una cadena de texto')
        .notEmpty().withMessage('La marca no puede estar vacía')
];

// Middleware para asegurarse de que al menos uno esté presente
export function validateBrandDelete(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);

    const { id_marca, marca } = req.query;

    if (!id_marca && !marca) {
        return res.status(400).json({
            status: 'error',
            message: 'Error al Eliminar la marca'
        });
    }

    if (!errors.isEmpty()) {
        return res.status(422).json({
            status: 'error',
            message: 'Errores de validación',
            errors: errors.array()
        });
    }

    next();
}
