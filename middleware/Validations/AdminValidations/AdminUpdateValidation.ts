import { check, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validaciones para actualizar un administrador
export const adminUpdateValidation: ValidationChain[] = [
    // Verificar que al menos uno de los identificadores exista
    check('id_administrador')
        .optional()
        .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo'),

    check('correo_admin_busqueda')
        .optional()
        .isEmail().withMessage('El correo debe ser un correo válido'),

    // Validaciones del nuevo contenido
    check('correo_admin')
        .optional({ nullable: true }) // Permitir null o undefined
        .custom((value) => {
            if (value === '') return true; // Permitir vacío explícitamente
            if (!/\S+@\S+\.\S+/.test(value)) {
                throw new Error('Correo inválido');
            }
            return true;
        }),

    check('contrasena')
        .optional({ nullable: true })
        .custom((value) => {
            if (value === '') return true;
            if (value.length < 8 || value.length > 100) {
                throw new Error('La contraseña debe tener entre 8 y 100 caracteres');
            }
            if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]+$/.test(value)) {
                throw new Error('La contraseña debe contener al menos una letra y un número');
            }
            return true;
        })
];

// Middleware para verificar validaciones
export function validateAdminUpdate(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    const { id_administrador, correo_admin_busqueda, correo_admin, contrasena } = req.body;

    // Validar que al menos uno de los identificadores esté presente
    if (!id_administrador && !correo_admin_busqueda) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el "id" o el "correo_admin_busqueda" del administrador a actualizar'
        });
    }

    // Validar que haya al menos un campo para actualizar
    if ((correo_admin === undefined || correo_admin === '') && (contrasena === undefined || contrasena === '')) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar al menos un campo para actualizar: "correo_admin" o "contrasena"'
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
