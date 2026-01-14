import { query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para obtener categoría por id o nombre
export const categoryGetValidation = [
    query('id_categoria')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    query('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser una cadena de texto')
        .notEmpty().withMessage('El nombre no puede estar vacío'),
];

// Middleware para manejar errores de validación
export function validateCategoryGet(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_categoria, nombre } = req.query;

    // Validar que al menos uno de los identificadores esté presente
    if (!id_categoria && !nombre) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o el "nombre" de la categoría a consultar'
        });
    }

    // Validaciones de formato
    if (!errors.isEmpty()) {
        return res.status(422).json({
            status: 'error',
            message: 'Errores de validación',
            errors: errors.array()
        });
    }

    next();
}
