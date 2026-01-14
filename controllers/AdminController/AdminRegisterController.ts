import { Request, Response } from "express";
import AdminServices from '../../services/AdminServices';
import Admin from '../../Dto/AdminDto/AdminDto';

const AdminRegisterController = async (req: Request, res: Response) => {
    const { id_administrador, correo_admin, contrasena } = req.body;

    try {
        /// Validations ///
        if (!correo_admin || !contrasena) {
            return res.status(400).json({ 
                status: 'error', 
                message: 'Debe proporcionar correo_admin y contraseña' 
            });
        }

        const admin = new Admin(id_administrador, correo_admin, contrasena);
        const createdAdmin = await AdminServices.addAdmin(admin);

        /// Success ///
        return res.status(201).json({ 
            status: 'Admin Registrado Correctamente', 
            data: createdAdmin 
        });
    } catch (error) {
        return res.status(500).json({ 
            status: 'error', 
            message: (error as Error).message 
        });
    }
};

export default AdminRegisterController;
