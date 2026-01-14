import Express from "express";
import deleteCategoryController from "../../controllers/CategoryController/CategoryDeleteController";
import { validateCategoryDelete, categoryDeleteValidation } from "../../middleware/Validations/CategoryValidations/CategoryDeleteValidation";

const router = Express.Router();
router.delete("/", categoryDeleteValidation,  validateCategoryDelete, deleteCategoryController);

export default router;