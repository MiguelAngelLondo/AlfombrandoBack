import { check, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para actualizar un producto
export const productUpdateValidation = [
    check('id_producto')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('nombre_busqueda')
        .optional()
        .isString().withMessage('El nombre de búsqueda debe ser una cadena de texto')
        .notEmpty().withMessage('El nombre de búsqueda no puede estar vacío'),

    check('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser una cadena de texto'),

    check('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser una cadena de texto'),

    check('imagen_url')
        .optional()
        .isURL().withMessage('La imagen debe ser una URL válida'),

    check('id_categoria')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID de la categoría debe ser un número entero positivo'),

    check('presentacion_tipo')
        .optional()
        .isString().withMessage('El tipo de presentación debe ser texto'),

    check('presentacion_valor')
        .optional()
        .isString().withMessage('El valor de presentación debe ser texto'),

    check('marca_id')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID de la marca debe ser un número entero positivo'),
];

// Middleware para validar que al menos uno de los identificadores esté presente y que no haya errores de formato
export function validateProductUpdate(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_producto, nombre_busqueda } = req.body;

    if (!id_producto && !nombre_busqueda) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o el "nombre_busqueda" del producto a actualizar'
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
