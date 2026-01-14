import { Request, Response } from "express";
import Admin from "../../Dto/AdminDto/AdminDto";
import AdminServices from "../../services/AdminServices";

const updateAdmin = async (req: Request, res: Response) => {
    const { id_administrador, correo_admin, correo_busqueda, contrasena } = req.body;

    /// Validations ///
    if (!id_administrador && !correo_busqueda) {
        return res.status(400).json({ 
            status: 'error', 
            message: 'Debe proporcionar el id o el correo_busqueda del administrador' 
        });
    }

    const admin = new Admin(id_administrador || 0, correo_admin, contrasena);

    try {
        if (id_administrador) {
            /// Update by id ///
            await AdminServices.updateAdmin(id_administrador, admin);
            return res.status(200).json({ status: 'update ok', method: 'by id' });
        } else if (correo_busqueda) {
            /// Update by correo ///
            await AdminServices.updateAdminByEmail(correo_busqueda, admin);
            return res.status(200).json({ status: 'update ok', method: 'by correo_admin' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};

export default updateAdmin;
