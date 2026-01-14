import express from "express";
import AdminDelete from "../../controllers/AdminController/AdminDeleteController";
import { validateAdminDelete, adminDeleteValidation } from "../../middleware/Validations/AdminValidations/AdminDeleteValidation";

const router = express.Router();

router.delete('/',adminDeleteValidation, validateAdminDelete, AdminDelete);

export default router;