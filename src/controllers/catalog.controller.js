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
  /**
   * Render the coffee details page for a specific coffee.
   *
   * This method fetches a coffee by its reference and its attributes, then renders the 'coffee-details' view
   * with the coffee object and a string of its attributes.
   *
   * @async
   * @function displayCoffee
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  async displayCoffee(req, res) {
    // Get the coffee reference from the URL parameters
    const coffeeRef = req.params.reference;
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

    // Render the coffee-details page with the coffee and its attributes
    res.render('coffee-details', {
      coffee,
      coffeeAttributes: coffeeAttributes.join(', '),
    });
  },
};
