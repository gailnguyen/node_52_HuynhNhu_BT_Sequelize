import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "mysql://root:019701@localhost:3307/db_food_booking",
  { timezone: "+07:00" }
);

try {
  await sequelize.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

export default sequelize;
