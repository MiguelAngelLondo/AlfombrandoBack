import Express from "express";
import TextUpdateController from '../../controllers/TextsController/TextUpdateController';

const router = Express.Router();

router.put('/', TextUpdateController);

export default router;