import { check, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para registrar un nuevo producto
export const productRegisterValidation = [
    check('nombre')
        .notEmpty().withMessage('El nombre es obligatorio')
        .isString().withMessage('El nombre debe ser una cadena de texto'),

    check('descripcion')
        .notEmpty().withMessage('La descripción es obligatoria')
        .isString().withMessage('La descripción debe ser una cadena de texto'),

    check('imagen_url')
        .notEmpty().withMessage('La URL de la imagen es obligatoria')
        .isURL().withMessage('La imagen debe ser una URL válida'),

    check('id_categoria')
        .notEmpty().withMessage('La categoría es obligatoria')
        .isInt({ min: 1 }).withMessage('El ID de la categoría debe ser un número entero positivo'),

    check('presentacion_tipo')
        .notEmpty().withMessage('El tipo de presentación es obligatorio')
        .isString().withMessage('El tipo de presentación debe ser texto'),

    check('presentacion_valor')
        .notEmpty().withMessage('El valor de presentación es obligatorio')
        .isString().withMessage('El valor de presentación debe ser texto'),

    check('id_marca')
        .notEmpty().withMessage('El ID de la marca es obligatorio')
        .isInt({ min: 1 }).withMessage('El ID de la marca debe ser un número entero positivo'),
];

// Middleware para manejar errores de validación
export function validateProductRegister(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({
            status: 'error',
            message: 'Errores de validación...',
            errors: errors.array()
        });
    }

    next();
}
