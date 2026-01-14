import Express from "express";
import CategoryGetAllController from "../../controllers/CategoryController/CategoryGetAll";

const router = Express.Router();

router.get("/", CategoryGetAllController);

export default router;