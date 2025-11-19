const { Pool } = require("pg");
const pool = new Pool({
  host: "db",
  port: 5432,
  password: "Poojarai11@",
  database: "db123",
});

module.exports = pool;
