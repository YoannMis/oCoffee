import { Router } from 'express';
import homeController from '../controllers/home.controller.js';

/**
 * Router for handling home page related routes.
 * @module routers/homeRouter
 */
const homeRouter = Router();

/**
 * GET /
 * Route for rendering the home page.
 * Calls the displayHome method from homeController.
 */
homeRouter.get('/', homeController.displayHome);

export default homeRouter;
