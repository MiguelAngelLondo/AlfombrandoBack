import express from "express";
import ProductRegisterController from '../../controllers/ProductController/ProductRegisterController';
import { validateProductRegister, productRegisterValidation } from "../../middleware/Validations/ProductValidations/ProductRegisterValidation";

const router = express.Router();
router.post('/', productRegisterValidation, validateProductRegister, ProductRegisterController);


export default router;