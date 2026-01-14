import AdminServices from "../../services/AdminServices";
import AuthAdminDto from "../../Dto/AdminDto/AdminAuthDto";
import generateToken from "../../Helpers/generateToken";
import { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const AdminLoginController = async (req: Request, res: Response) => {
    try {
        const { correo_admin, contrasena } = req.body;

        if (!correo_admin || !contrasena) {
            return res.status(400).json({ status: 'error', message: 'Debe proporcionar correo del administrador y contraseña' });
        }

        const login = await AdminServices.AdminLogin(new AuthAdminDto(correo_admin, contrasena));

        if (!login.logged) {
            return res.status(401).json({ 
                status: 'unauthorized', 
                message: login.status 
            });
        }

        return res.status(200).json({
            status: 'ok',
            message: 'Login exitoso',
            data: {
                correo_admin: login.correo_admin,
                token: generateToken(
                    { id_administrador: login.id_administrador, correo_admin: login.correo_admin },
                    process.env.KEY_TOKEN,
                    5
                )
            }
        });
    } catch (error) {
        return res.status(500).json({ status: 'error', message: 'Error al realizar el login' });
    }
};

export default AdminLoginController;
