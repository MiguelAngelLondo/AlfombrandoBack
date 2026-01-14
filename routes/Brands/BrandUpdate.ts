import express from 'express';
import brandUpdate from '../../controllers/BrandController/BrandUpdateController';
import { validateBrandUpdate, brandUpdateValidation } from '../../middleware/Validations/BrandValidations/BrandUpdateValidation';

const router = express.Router();
router.put('/', brandUpdateValidation, validateBrandUpdate, brandUpdate);

export default router;