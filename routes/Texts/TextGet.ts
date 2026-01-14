import Express from "express";
import TextGet from '../../controllers/TextsController/TextGetController';

const router = Express.Router();

router.get('/', TextGet);


export default router;