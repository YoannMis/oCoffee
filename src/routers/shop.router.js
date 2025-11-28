
// Import the Express Router and the shop controller
import { Router } from 'express';
import shopController from '../controllers/shop.controller.js';


/**
 * Express router for shop-related routes.
 * @type {import('express').Router}
 */
const shopRouter = Router();


/**
 * Route to render the shop page.
 * Handles GET requests to '/Boutique'.
 */
shopRouter.get('/Boutique', shopController.displayShop);


/**
 * Exports the shop router to be used in the main application.
 */
export default shopRouter;
