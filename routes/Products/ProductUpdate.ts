import express from "express";
import ProductUpdateController from '../../controllers/ProductController/ProductUpdateController';
import { validateProductUpdate, productUpdateValidation } from "../../middleware/Validations/ProductValidations/ProductUpdateValidation";

const router = express.Router();
router.put('/', productUpdateValidation, validateProductUpdate, ProductUpdateController);


export default router;
