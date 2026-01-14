import { Request, Response } from "express";

import CategoryServices from "../../services/CategoryServices";



const getAllCategories = async (req: Request, res: Response) => {



const page = parseInt(req.query.page as string, 10) || 1;

const limit = parseInt(req.query.limit as string, 10) || 10;

const search = req.query.search as string || '';

try {

const {categories, totalCount}= await CategoryServices.getAllCategories(page, limit, search);


res.setHeader('X-Total-Count', totalCount.toString());

return res.status(200).json(categories);

} catch (error) {

return res.status(500).json({ status: 'error', message: (error as Error).message });

}

};



export default getAllCategories;