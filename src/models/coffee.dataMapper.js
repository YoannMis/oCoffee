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
  /**
   * Retrieve all coffees with their country information from the database.
   *
   * @async
   * @function getAllCoffees
   * @returns {Promise<Array<Object>>} Array of coffee objects with country information
   */
  async getAllCoffees() {
    // SQL query to select all coffees with their country name
    const selectCoffeesQuery = `
      SELECT c.coffee_ref, c.coffee_name, c.image, c.price,
      o.name AS origin
      FROM coffees c
      INNER JOIN coffees_have_countries
      USING(coffee_ref)
      INNER JOIN countries o
      USING(country_id)
    `;

    const result = await client.query(selectCoffeesQuery);
    return result.rows;
  },
  /**
   * Retrieve a single coffee by its reference, including its origin.
   *
   * @async
   * @function getCoffee
   * @param {string} reference - The reference of the coffee to retrieve
   * @returns {Promise<Object>} The coffee object with origin information
   */
  async getCoffee(reference) {
    // SQL query to select a coffee and its origin by reference
    const selectCoffeeQuery = `
      SELECT c.*, o.name AS origin
      FROM countries o
      INNER JOIN coffees_have_countries
      USING(country_id)
      INNER JOIN coffees c
      USING(coffee_ref)
      WHERE c.coffee_ref = '${reference}'
    `;

    const result = await client.query(selectCoffeeQuery);
    return result.rows[0];
  },

  /**
   * Retrieve coffee attributes (intensity and tasting notes) by coffee reference.
   *
   * @async
   * @function getCoffeeAttributes
   * @param {string} reference - The reference of the coffee to retrieve attributes for
   * @returns {Promise<Object>} The coffee attributes object (intensity, notes)
   */
  async getCoffeeAttributes(reference) {
    // SQL query to select coffee attributes by reference
    const selectCoffeeAttributesQuery = `
      SELECT a.coffee_intensity AS intensity, a.coffee_tasting_notes AS notes
      FROM coffee_attributes a
      INNER JOIN coffees c
      USING(attributes_id)
      WHERE c.coffee_ref = '${reference}'
    `;

    const result = await client.query(selectCoffeeAttributesQuery);
    return result.rows[0];
  },
  /**
   * Retrieve three random coffees from the database, excluding a specific reference.
   *
   * This method selects three random coffees, excluding the coffee with the given reference,
   * and includes their origin information.
   *
   * @async
   * @function getThreeCoffeesRandomly
   * @param {string|number} reference - The reference of the coffee to exclude from the results
   * @returns {Promise<Array<Object>>} Array of three random coffee objects with origin
   */
  async getThreeCoffeesRandomly(reference) {
    // SQL query to select three random coffees, excluding the given reference
    const selectThreeCoffeesRandomlyQuery = `
      SELECT c.*, o.name AS origin
      FROM coffees c
      INNER JOIN coffees_have_countries
      USING(coffee_ref)
      INNER JOIN countries o
      USING(country_id)
      WHERE c.coffee_ref <> ${reference}
      ORDER BY RANDOM()
      LIMIT 3;
    `;

    const result = await client.query(selectThreeCoffeesRandomlyQuery);
    return result.rows;
  }
};
