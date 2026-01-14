import Express from "express";
import getBrands from "../../controllers/BrandController/BrandGetController";
import { validateBrandGet, brandGetValidation } from "../../middleware/Validations/BrandValidations/BrandGetValidation";

const router = Express.Router();
router.get("/", brandGetValidation, validateBrandGet, getBrands);

export default router;