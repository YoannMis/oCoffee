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
   * Retrieve all coffees from the database.
   *
   * @async
   * @function getAllCoffees
   * @returns {Promise<Array<Object>>} Array of coffee objects from the database
   */
  async getAllCoffees() {
    // Execute SQL query to fetch all coffees
    const results = await client.query(`
      SELECT *
      FROM coffees;
    `);
    return results.rows;
  },
};
