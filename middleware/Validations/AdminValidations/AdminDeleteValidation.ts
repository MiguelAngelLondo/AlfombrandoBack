import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para eliminar un administrador por ID o correo_admin
export const adminDeleteValidation: ValidationChain[] = [
    check('id_administrador')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('correo_admin')
        .optional()
        .isEmail().withMessage('El correo_admin debe ser un correo válido')
];

// Middleware para asegurarse de que al menos uno esté presente
export function validateAdminDelete(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);

    const { id_administrador, correo_admin } = req.query;

    if (!id_administrador && !correo_admin) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o el "correo_admin" del administrador a eliminar'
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
