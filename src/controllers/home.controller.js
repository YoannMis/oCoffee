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
   * @async
   * @function displayHome
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   * @returns {Promise<void>}
   * @throws Will render a 500 error page if the database query fails.
   */
  async displayHome(req, res) {
    try {
      const threeLatestCoffees = await coffeeDataMapper.getThreeLatestCoffees();

      // Render the 'home' view, passing the three latest coffees to the template
      res.render('home', { coffees: threeLatestCoffees });
    } catch(error) {
      // Log the error and render a 500 error page
      console.log(error.message);
      res.status(500).render('error/500');
    }
  },
};
