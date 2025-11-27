import { Router } from 'express';
import shopController from '../controllers/shop.controller.js';

const shopRouter = Router();

shopRouter.get('/Boutique', shopController.displayShop);

export default shopRouter;
