import express  from "express";
import AdminUpdate from "../../controllers/AdminController/AdminUpdateController";
import { validateAdminUpdate, adminUpdateValidation } from "../../middleware/Validations/AdminValidations/AdminUpdateValidation";

const router = express.Router();

router.put('/', adminUpdateValidation, validateAdminUpdate, AdminUpdate);

export default router;  