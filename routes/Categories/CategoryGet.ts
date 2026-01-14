import express from "express";
import CategoryGet from "../../controllers/CategoryController/CategoryGet";
import { validateCategoryGet, categoryGetValidation } from "../../middleware/Validations/CategoryValidations/CategoryGetValidation";

const router = express.Router();
router.get("/", categoryGetValidation, validateCategoryGet, CategoryGet);

export default router;