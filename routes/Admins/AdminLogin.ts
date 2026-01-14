import Express from "express";
import AdminLogin from "../../controllers/AdminController/AdminLoginController";
import { validateAdminLogin, adminLoginValidation } from "../../middleware/Validations/AdminValidations/AdminLoginValidation";

const router = Express.Router();

router.post('/', adminLoginValidation, validateAdminLogin, AdminLogin);

export default router;
