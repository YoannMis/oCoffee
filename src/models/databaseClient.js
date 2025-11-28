/**
 * Database client module
 *
 * This module initializes and exports a PostgreSQL client instance using the 'pg' library.
 * The connection string is retrieved from the POSTGRES_CONNECTION_STRING environment variable.
 * The client is connected immediately upon import.
 *
 * @module databaseClient
 */

import { Client } from 'pg';


/**
 * The PostgreSQL client instance.
 *
 * @type {Client}
 */
const client = new Client(process.env.POSTGRES_CONNECTION_STRING);


// Connect to the PostgreSQL database
client.connect();


/**
 * Exports the connected PostgreSQL client for use in other modules.
 */
export default client;
