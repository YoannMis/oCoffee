/**
 * Shop controller object containing methods for rendering the shop page.
 * @module controllers/shopController
 */
export default {
  /**
   * Render the shop page.
   *
   * @function displayShop
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  displayShop: (req, res) => {
    res.render('shop');
  },
};
