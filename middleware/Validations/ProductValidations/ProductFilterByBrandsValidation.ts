import { check, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para obtener productos por marca (id o nombre)
export const productByBrandValidation = [
    check('id_marca')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID de la marca debe ser un número entero positivo'),

    check('nombre_marca')
        .optional()
        .isString().withMessage('El nombre de la marca debe ser una cadena de texto')
        .notEmpty().withMessage('El nombre de la marca no puede estar vacío'),
];

// Middleware para manejar errores de validación y requerimiento de al menos un identificador
export function validateProductByBrand(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_marca, nombre_marca } = req.query;

    if (!id_marca && !nombre_marca) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id_marca" o el "nombre_marca" de la marca'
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
