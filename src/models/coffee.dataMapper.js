// Import the PostgreSQL client instance
import client from './databaseClient.js';

/**
 * Coffee data mapper module
 *
 * Provides methods to interact with the 'coffees' table in the database.
 * @module models/coffeeDataMapper
 */
export default {
  /**
   * Retrieve the three latest coffees from the database.
   *
   * @async
   * @function getThreeLatestCoffees
   * @returns {Promise<Array<Object>>} Array of the three latest coffee objects (reference, name, image)
   */
  async getThreeLatestCoffees() {
    // SQL query to select the three most recent coffees by reference
    const selectCoffeesQuery = `
      SELECT c.coffee_ref, c.coffee_name, c.image
      FROM coffees c
      ORDER BY c.coffee_ref DESC
      LIMIT 3
    `;

    const result = await client.query(selectCoffeesQuery);
    return result.rows;
  },
};
