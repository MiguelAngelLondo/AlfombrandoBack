import Express from "express";
import BrandGetAllController from "../../controllers/BrandController/BrandGetAllController";

const router = Express.Router();
router.get("/", BrandGetAllController);

export default router;