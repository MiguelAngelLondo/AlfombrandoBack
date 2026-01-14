import express from "express";
import AdminRegister from "../../controllers/AdminController/AdminRegisterController";
import { validateAdminRegister, adminRegisterValidation } from "../../middleware/Validations/AdminValidations/AdminRegisterValidation";

const router = express.Router();

router.post('/', adminRegisterValidation, validateAdminRegister, AdminRegister);


export default router;