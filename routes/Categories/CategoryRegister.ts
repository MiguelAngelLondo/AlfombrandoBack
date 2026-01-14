import  Express from "express";
import CategoryRegisterController from "../../controllers/CategoryController/CategoryRegisterController";
import { validateCategoryRegister, categoryRegisterValidation } from "../../middleware/Validations/CategoryValidations/CategoryRegisterValidation";

const router = Express.Router();

router.post('/', categoryRegisterValidation, validateCategoryRegister, CategoryRegisterController);

export default router;