const app = require("./app");
const pool = require("./config/database");

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to PostgreSQL");
  } catch (error) {
    console.error("PostgreSQL connection failed");
    console.error(error.message);
    process.exit(1);
  }

  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`Routes loaded successfully: ${app.locals.routeInventory.join(", ")}`);

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
