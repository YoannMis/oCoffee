/**
 * Controller for handling catalog page logic.
 * @module controllers/catalogController
 */
export default {
  /**
   * Renders the catalog page.
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  displayCatalog: (req, res) => {
    res.render('catalog');
  },
};
