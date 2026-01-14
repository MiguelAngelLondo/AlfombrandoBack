import Express from "express";
import getProductsByCategory from "../../controllers/ProductController/ProductFilterByCategoriesController";
import { validateProductByCategory, productByCategoryValidation } from "../../middleware/Validations/ProductValidations/ProductFilterByCategoriesValidation";

const router = Express.Router();

router.get("/", productByCategoryValidation, validateProductByCategory, getProductsByCategory);

export default router;
