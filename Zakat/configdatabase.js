import { Sequelize } from "sequelize";

const db = new Sequelize("datadummy", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
  port: 4306,
});

export default db;
