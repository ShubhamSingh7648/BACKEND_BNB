import { Sequelize } from "sequelize";
import { dbConfig } from "../../config/index"; // adjust path if needed

const sequelize = new Sequelize({
  dialect: "mysql",
  host: dbConfig.DB_HOST,
  port: dbConfig.DB_PORT || 3306,
  username: dbConfig.DB_USER,
  password: dbConfig.DB_PASSWORD,
  database: dbConfig.DB_NAME,

  logging: true, // shows SQL queries in terminal
})
export default sequelize;