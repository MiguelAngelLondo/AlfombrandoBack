import express from "express";
import ProductDeleteController from '../../controllers/ProductController/ProductDeleteController';
import { validateProductDelete, productDeleteValidation } from "../../middleware/Validations/ProductValidations/ProductDeleteValidation";

const router = express.Router();
router.delete('/', productDeleteValidation, validateProductDelete, ProductDeleteController);


export default router;