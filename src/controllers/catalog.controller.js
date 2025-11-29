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
   * Render the catalog page with all coffees from the database.
   *
   * This method fetches all coffee entries using the data mapper and renders the 'catalog' view,
   * passing the coffees as data to the template.
   *
   * @async
   * @function displayCatalog
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  async displayCatalog(req, res) {
    // Fetch all coffees from the database
    const coffees = await coffeeDataMapper.getAllCoffees();
    // Render the catalog page with the list of coffees
    res.render('catalog', { coffees });
  },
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
};
