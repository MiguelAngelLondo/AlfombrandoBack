import express from "express";
import ProductGetController from '../../controllers/ProductController/ProductGetController';
import { validateProductGet, productGetValidation } from "../../middleware/Validations/ProductValidations/ProductGetValidation";

const router = express.Router();
router.get('/', productGetValidation, validateProductGet, ProductGetController);


export default router;