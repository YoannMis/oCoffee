import coffees from '../../data/coffee-sample-data.json' with { type: 'json' };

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
    res.render('catalog', { coffees });
  },

  /**
   * Renders the coffee-details page.
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   */
  displayCoffee: (req, res) => {
    const coffeeRef = req.params.reference;
    const coffee = coffees.find((coffee) => coffee.reference === coffeeRef);
    console.table(coffee);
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
