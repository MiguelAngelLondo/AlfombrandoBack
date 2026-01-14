import { Request, Response } from "express";
import AdminServices from "../../services/AdminServices";

const getAllAdmins = async (req: Request, res: Response) => {
    
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const search = req.query.search as string || '';
    try {
        const {admins, totalCount} = await AdminServices.getAllAdmins(page, limit, search);

        res.setHeader('X-Total-Count', totalCount.toString());

        return res.status(200).json(admins);
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};
export default getAllAdmins;