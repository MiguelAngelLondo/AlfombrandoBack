import { Request, Response } from "express";
import adminServices from "../../services/AdminServices";

const deleteAdmin = async (req: Request, res: Response) => {
    const { id_administrador, correo_admin } = req.query;

    try {
        if (id_administrador) {
            /// Delete by id ///
            await adminServices.deleteAdmin(Number(id_administrador));
            return res.status(200).json({ status: 'delete ok', method: 'by id' });

        } else if (correo_admin) {
            /// Delete by correo ///
            await adminServices.deleteAdminByEmail(String(correo_admin));
            return res.status(200).json({ status: 'delete ok', method: 'by correo_admin' });

        } else {
            /// Validations ///
            return res.status(400).json({ status: 'error', message: 'Debe proporcionar id o correo_admin' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};

export default deleteAdmin;
