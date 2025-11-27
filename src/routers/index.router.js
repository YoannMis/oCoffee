import { Router } from 'express';
import homeRouter from './home.router.js';
import catalogRouter from './catalog.router.js';

/**
 * Main router that combines all sub-routers for the application.
 * @module routers/indexRouter
 */
const router = Router();

/**
 * Use the home router for home page related routes.
 */
router.use(homeRouter);

/**
 * Use the catalog router for catalog related routes.
 */
router.use(catalogRouter);

export default router;
