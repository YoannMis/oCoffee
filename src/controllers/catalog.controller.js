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
    try {
      // Fetch all coffees from the database
      const coffees = await coffeeDataMapper.getAllCoffees();
      // Render the catalog page with the list of coffees
      res.render('catalog', { coffees });
    } catch(error) {
      // Log the error and render a 500 error page
      console.log(error.message);
      res.status(500).render('error/500');
    }
  },
  /**
   * Render the coffee details page for a specific coffee.
   *
   * This method fetches a coffee by its reference, its attributes, and three random coffees (excluding the current one),
   * then renders the 'coffee-details' view with the coffee object, a string of its attributes, and the random coffees.
   *
   * @async
   * @function displayCoffeeDetails
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  async displayCoffeeDetails(req, res, next) {
    try {
      // Get the coffee reference from the URL parameters
      const coffeeRef = parseInt(req.params.reference, 10);
      // Fetch the coffee object from the database
      const coffee = await coffeeDataMapper.getCoffee(coffeeRef);
      // Fetch the coffee's attributes from the database
      const coffeeAttributesObj = await coffeeDataMapper.getCoffeeAttributes(coffeeRef);
      // Build an array of attribute values that are truthy
      const coffeeAttributes = [];
      for (const attribute in coffeeAttributesObj) {
        if (coffeeAttributesObj[attribute]) {
          coffeeAttributes.push(coffeeAttributesObj[attribute]);
        }
      }
      // Fetch three random coffees, excluding the current one
      const threeCoffeesGotRandomly = await coffeeDataMapper.getThreeCoffeesRandomly(coffeeRef);

      if(!coffee || !coffeeAttributesObj || !threeCoffeesGotRandomly) {
        next();
        return;
      }

      // Render the coffee-details page with the coffee, its attributes, and three random coffees
      res.render('coffee-details', {
        coffee,
        coffeeAttributes: coffeeAttributes.join(', '),
        coffees: threeCoffeesGotRandomly,
      });
    } catch(error) {
      // Log the error and render a 500 error page
      console.log(error.message);
      res.status(500).render('error/500');
    }
  },
};
