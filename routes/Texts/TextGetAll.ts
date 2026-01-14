import Express  from "express";
import textGetAll from "../../controllers/TextsController/TextGetAllController";

const router = Express.Router();

router.get("/", textGetAll);

export default router;