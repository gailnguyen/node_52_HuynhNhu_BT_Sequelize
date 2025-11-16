import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const resLike = sequelize.define(
  "resLike",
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
    date_like: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "Res_Likes",
    timestamps: false,
  }
);
export default resLike;
