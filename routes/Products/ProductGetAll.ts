import express from "express";
import ProductGetAllController from '../../controllers/ProductController/ProductGetAllController';

const router = express.Router();
router.get('/', ProductGetAllController);


export default router;