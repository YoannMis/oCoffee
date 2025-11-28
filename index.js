/**
 * Main entry point for the Ocoffee application.
 * Sets up the Express server, view engine, static files, and routing.
 */

import express from 'express';
import 'dotenv/config';
import router from './src/routers/index.router.js';
import { render } from 'ejs';

// Get the port from environment variables
const PORT = process.env.PORT;

const app = express();

/**
 * Set EJS as the view engine.
 * Views are located in the './src/views' directory.
 */
app.set('view engine', 'ejs');
app.set('views', './src/views');

/**
 * Serve static files from the 'public' directory.
 */
app.use(express.static('./public'));

/**
 * Use the main router for handling all routes.
 */
app.use(router);

/**
 * Middleware to handle 404 Not Found errors.
 * Renders the custom 404 error page when no route matches the request.
 *
 * @function
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @returns {void}
 */
app.use((req, res) => {
  res.status(404).render('error/404');
});

/**
 * Start the server and listen on the specified port.
 * Logs a message when the server is running.
 */
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
