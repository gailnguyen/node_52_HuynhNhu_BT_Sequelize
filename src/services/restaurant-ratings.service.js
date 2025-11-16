import { BadRequestException } from "../common/helpers/status-code-response.helper.js";
import sequelize from "../common/sequelize/connect.sequelize.js";
import resRate from "../models/restaurant-ratings.model.js";

const resRatingService = {
  submitRate: async (req) => {
    const { resId } = req.params;
    const { user_id, amount } = req.body;

    if (amount > 5) {
      throw new Error("Chỉ được đánh giá tối đa 5 sao");
    }
    const star = amount;

    const [rateRes] = await sequelize.query(
      `SELECT * FROM Restaurants WHERE res_id = ${resId}`
    );
    const [rateUser] = await sequelize.query(
      `SELECT * FROM Users WHERE user_id = ${user_id}`
    );

    if (rateRes.length === 0 || rateUser.length === 0) {
      throw new BadRequestException("User/Nhà hàng không tồn tại");
    } else {
      const newRate = await resRate.create({
        user_id: user_id,
        res_id: Number(resId),
        amount: star,
      });
      return newRate;
    }
  },

  getRateByResId: async (req) => {
    const { resId } = req.params;

    const [resExist] = await sequelize.query(
      `SELECT * FROM Res_Ratings WHERE res_id = ${resId}`
    );

    if (resExist.length === 0) {
      throw new BadRequestException(
        "Không tìm thấy ghi chép đánh giá của nhà hàng này"
      );
    } else {
      const listResByResId = await resRate.findAll({
        where: {
          res_id: resId,
        },
      });
      return listResByResId;
    }
  },

  getRateByUserId: async (req) => {
    const { userId } = req.params;

    const [userExist] = await sequelize.query(
      `SELECT * FROM Res_Ratings WHERE user_id = ${userId}`
    );

    if (userExist.length === 0) {
      throw new BadRequestException(
        "Không tìm thấy ghi chép đánh giá của user này"
      );
    } else {
      const listResByUserId = await resRate.findAll({
        where: {
          user_id: userId,
        },
      });
      return listResByUserId;
    }
  },
};

export default resRatingService;
