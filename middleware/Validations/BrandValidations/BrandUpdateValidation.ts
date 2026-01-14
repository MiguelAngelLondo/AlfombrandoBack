import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para actualizar una marca
export const brandUpdateValidation: ValidationChain[] = [
    // Identificadores (al menos uno debe estar)
    check('id_marca')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('marca_busqueda')
        .optional()
        .isString().withMessage('La marca de búsqueda debe ser texto')
        .notEmpty().withMessage('La marca de búsqueda no puede estar vacía'),

    // Campo nuevo obligatorio para actualizar
    check('marca')
        .notEmpty().withMessage('El campo "marca" es obligatorio')
        .isLength({ min: 2, max: 100 }).withMessage('La marca debe tener entre 2 y 100 caracteres')
        .matches(/^[a-zA-Z0-9\sáéíóúÁÉÍÓÚñÑ-]+$/)
        .withMessage('La marca solo puede contener letras, números, espacios y guiones'),
];

// Middleware para manejar errores de validación
export function validateBrandUpdate(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_marca, marca_busqueda } = req.body;

    if (!id_marca && !marca_busqueda) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o la "marca_busqueda" para actualizar'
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
