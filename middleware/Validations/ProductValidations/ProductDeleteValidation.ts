import { check, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para eliminar un producto por ID o nombre
export const productDeleteValidation = [
    check('id_producto')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser una cadena de texto')
        .notEmpty().withMessage('El nombre no puede estar vacío'),
];

// Middleware para manejar errores de validación
export function validateProductDelete(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_producto, nombre } = req.query;

    // Validar que al menos uno de los identificadores esté presente
    if (!id_producto && !nombre) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o el "nombre" del producto a eliminar'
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
