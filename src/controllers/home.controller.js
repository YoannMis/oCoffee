// Import the data mapper for database operations related to coffee
import coffeeDataMapper from '../models/coffee.dataMapper.js';

/**
 * Controller for handling home page logic.
 * @module controllers/homeController
 */
export default {
  /**
   * Renders the home page with the three latest coffees.
   *
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   * @returns {void}
   */
  async displayHome(req, res) {
    const threeLatestCoffees = await coffeeDataMapper.getThreeLatestCoffees();

    // Render the 'home' view, passing the three latest coffees to the template
    res.render('home', { coffees: threeLatestCoffees });
  },
};
