import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para obtener administrador por id o usuario
export const brandGetValidation: ValidationChain[] = [
    check('id_marca')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('marca')
        .optional()
        .isString().withMessage('La marca debe ser una cadena de texto')
        .notEmpty().withMessage('La marca no puede estar vacía')
];

// Middleware para validar que al menos uno esté presente
export function validateBrandGet(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_marca, marca } = req.query;

    if (!id_marca && !marca) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o la "marca" a consultar'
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
