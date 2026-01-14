import Express from "express";
import AdminGetAllController from "../../controllers/AdminController/AdminGetAllController";

const router = Express.Router();

router.get('/', AdminGetAllController);

export default router;