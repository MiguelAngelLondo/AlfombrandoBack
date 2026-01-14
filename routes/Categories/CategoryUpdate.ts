import Express from "express";
import updateCategory from "../../controllers/CategoryController/CategoryUpdateController";
import { validateCategoryUpdate, categoryUpdateValidation } from "../../middleware/Validations/CategoryValidations/CategoryUpdateValidation";


const router = Express.Router();
router.put("/", categoryUpdateValidation, validateCategoryUpdate, updateCategory);

export default router;