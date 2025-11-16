import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const orderDetail = sequelize.define(
  "orderDetail",
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    food_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    arr_sub_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "Orders",
    timestamps: false,
  }
);

export default orderDetail;
