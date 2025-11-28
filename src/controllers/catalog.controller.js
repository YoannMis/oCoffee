// Import the sample coffee data from a local JSON file
import coffees from '../../data/coffee-sample-data.json' with { type: 'json' };

// Import the data mapper for database operations related to coffee
import coffeeDataMapper from '../models/coffee.dataMapper.js';

/**
 * Controller for handling catalog page logic.
 * @module controllers/catalogController
 */
/**
 * Catalog controller object containing methods for rendering catalog and coffee details pages.
 */
export default {
  /**
   * Renders the catalog page.
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  /**
   * Render the catalog page with all coffees from the sample data.
   *
   * @function displayCatalog
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  displayCatalog: (req, res) => {
    res.render('catalog', { coffees });
  },

  /**
   * Renders the coffee-details page.
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  /**
   * Render the coffee details page for a specific coffee, and show the three latest coffees.
   *
   * @function displayCoffee
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  displayCoffee: (req, res) => {
    // Get the coffee reference from the URL parameters
    const coffeeRef = req.params.reference;
    // Find the coffee object matching the reference
    const coffee = coffees.find((coffee) => coffee.reference === coffeeRef);
    // Sort the coffees array by reference in descending order
    const sortedCoffees = coffees.toSorted((a, b) => b.reference - a.reference);

    // Select the three latest coffees
    const threeLatestCoffees = sortedCoffees.slice(0, 3);
    res.render('coffee-details', {
      coffee,
      coffees: threeLatestCoffees
    });
  },
  /**
   * Fetch all coffees from the database and send a connection confirmation.
   *
   * @async
   * @function displayCoffees
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  async displayCoffees(req, res) {
    try {
      // Retrieve all coffees from the database using the data mapper
      const coffees = await coffeeDataMapper.getAllCoffees();
      console.table(coffees);
      res.send('Connected to database');
    } catch (error) {
      // Log the error and render a 500 error page
      console.log(error.message);
      res.status(500).render('error/500');
    }
  },
};
