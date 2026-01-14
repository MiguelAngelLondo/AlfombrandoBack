import Express from "express";
import TextRegisterWelcomeController from '../../controllers/TextsController/TextRegisterController';

const router = Express.Router();

router.post('/', TextRegisterWelcomeController);


export default router;