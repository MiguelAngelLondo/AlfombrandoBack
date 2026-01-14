import { check, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para obtener productos por categoría (id o nombre)
export const productByCategoryValidation = [
    check('id_categoria')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID de la categoría debe ser un número entero positivo'),

    check('nombre')
        .optional()
        .isString().withMessage('El nombre de la categoría debe ser una cadena de texto')
        .notEmpty().withMessage('El nombre de la categoría no puede estar vacío'),
];

// Middleware para manejar errores de validación y requerimiento de al menos un identificador
export function validateProductByCategory(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_categoria, nombre } = req.query;

    if (!id_categoria && !nombre) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el id de la categoria o el nombre de la categoría'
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
