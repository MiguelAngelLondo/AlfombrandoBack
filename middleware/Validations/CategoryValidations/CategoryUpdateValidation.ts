import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para actualizar una categoría
export const categoryUpdateValidation: ValidationChain[] = [
    // Al menos uno de los identificadores debe estar presente
    check('id_categoria')
        .optional()
        .isInt({ min: 1 }).withMessage('El "id" debe ser un número entero positivo'),

    check('nombre_busqueda')
        .optional()
        .isString().withMessage('El "nombre_busqueda" debe ser una cadena de texto')
        .notEmpty().withMessage('El "nombre_busqueda" no puede estar vacío'),

    // Validaciones del nuevo nombre
    check('nombre')
        .notEmpty().withMessage('Debe proporcionar el nuevo "nombre"')
        .isLength({ min: 2, max: 100 }).withMessage('El "nombre" debe tener entre 2 y 100 caracteres')
];

// Middleware para validar los resultados
export function validateCategoryUpdate(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_categoria, nombre_busqueda, nombre } = req.body;

    if (!id_categoria && !nombre_busqueda) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar "id" o "nombre_busqueda" para identificar la categoría'
        });
    }

    if (!nombre) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar un nuevo "nombre" para la categoría'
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
