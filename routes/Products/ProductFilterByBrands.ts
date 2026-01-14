import Express from "express";
import getProductsByBrands from "../../controllers/ProductController/ProductFilterByBrandsController";
import { productByBrandValidation, validateProductByBrand } from "../../middleware/Validations/ProductValidations/ProductFilterByBrandsValidation";

const router = Express.Router();
router.get('/', productByBrandValidation, validateProductByBrand, getProductsByBrands);

export default router;
