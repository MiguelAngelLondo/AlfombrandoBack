import  Express  from "express";
import AdminGet from "../../controllers/AdminController/AdminGetController";
import { validateAdminGet, adminGetValidation } from "../../middleware/Validations/AdminValidations/AdminGetValidation";

const router = Express.Router();

router.get('/', adminGetValidation, validateAdminGet, AdminGet);


export default router;