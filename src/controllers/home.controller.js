/**
 * Controller for handling home page logic.
 * @module controllers/homeController
 */
export default {
  /**
   * Renders the home page.
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  displayHome: (req, res) => {
    res.render('home');
  },
};
