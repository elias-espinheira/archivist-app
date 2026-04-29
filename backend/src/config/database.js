const { Pool } = require("pg");
const env = require("./env");

const usingDatabaseUrl = Boolean(env.databaseUrl);

const pool = usingDatabaseUrl
  ? new Pool({
      connectionString: env.databaseUrl,
      ssl:
        env.nodeEnv === "production"
          ? {
              rejectUnauthorized: false,
            }
          : false,
    })
  : new Pool({
      host: env.dbHost,
      port: env.dbPort,
      database: env.dbName,
      user: env.dbUser,
      password: env.dbPassword,
    });

module.exports = pool;
