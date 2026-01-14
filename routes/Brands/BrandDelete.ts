import Express from "express";
import deleteBrand from "../../controllers/BrandController/BrandDeleteController";
import { brandDeleteValidation, validateBrandDelete } from "../../middleware/Validations/BrandValidations/BrandDeleteValidation";


const router = Express.Router();

router.delete('/', brandDeleteValidation, validateBrandDelete, deleteBrand);
export default router;
