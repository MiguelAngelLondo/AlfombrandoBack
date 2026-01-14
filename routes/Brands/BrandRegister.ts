import  Express from "express";
import BrandRegisterController from "../../controllers/BrandController/BrandRegisterController";
import { validateBrandRegister, brandRegisterValidation } from "../../middleware/Validations/BrandValidations/BrandRegisterValidation";

const router = Express.Router();
router.post("/",  brandRegisterValidation, validateBrandRegister, BrandRegisterController);

export default router;