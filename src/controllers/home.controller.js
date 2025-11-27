import coffees from '../../data/coffee-sample-data.json' with { type: 'json' };

/**
 * Controller for handling home page logic.
 * @module controllers/homeController
 */
export default {
  /**
   * Renders the home page with the three latest coffees.
   * Sorts the coffee data by reference in descending order and selects the top three.
   *
   * @function
   * @param {import('express').Request} req - Express request object
   * @param {import('express').Response} res - Express response object
   * @returns {void}
   */
  displayHome: (req, res) => {
    // Sort the coffees array by reference in descending order
    const sortedCoffees = coffees.toSorted((a, b) => b.reference - a.reference);

    // Select the three latest coffees
    const threeLatestCoffees = sortedCoffees.slice(0, 3);

    // Render the 'home' view, passing the three latest coffees to the template
    res.render('home', { coffees: threeLatestCoffees });
  },
};
