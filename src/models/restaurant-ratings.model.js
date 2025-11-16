import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const resRate = sequelize.define(
  "resRate",
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    res_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    amount: {
      type: DataTypes.NUMBER,
      allowNull: false,
    },
    date_rate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "Res_Ratings",
    timestamps: false,
  }
);

export default resRate;
