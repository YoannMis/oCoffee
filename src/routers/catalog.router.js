import { Router } from 'express';
import catalogController from '../controllers/catalog.controller.js';

/**
 * Router for handling catalog related routes.
 * @module routers/catalogRouter
 */
const catalogRouter = Router();

/**
 * GET /Catalogue
 * Route for rendering the catalog page.
 * Calls the displayCatalog method from catalogController.
 */
catalogRouter.get('/Catalogue', catalogController.displayCatalog);

/**
 * GET /Catalogue/Cafe/:reference
 * Route for rendering the coffee-details page.
 * Calls the displayCoffee method from catalogController.
 */
catalogRouter.get('/Catalogue/Cafe/:reference', catalogController.displayCoffee);

/**
 * GET /test_db_connection
 * Testing Route to test the connection to database.
 * Calls the displayCoffees method from catalogController.
 */
catalogRouter.get('/test_db_connection', catalogController.displayCoffees);

export default catalogRouter;
