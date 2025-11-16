import { where } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";
import resLike from "../models/restaurant-likes.model.js";
import { responseError } from "../common/helpers/response.helper.js";
import { BadRequestException } from "../common/helpers/status-code-response.helper.js";

const resLikeService = {
  like: async (req) => {
    const { user_id } = req.body;
    const { resId } = req.params;

    const [likeRes] = await sequelize.query(
      `SELECT * FROM Restaurants WHERE res_id = ${resId}`
    );
    const [likeUser] = await sequelize.query(
      `SELECT * FROM Users WHERE user_id = ${user_id}`
    );

    if (likeRes.length === 0 || likeUser.length === 0) {
      throw new BadRequestException("User/Nhà hàng không tồn tại");
    } else {
      const newLike = await resLike.create({
        user_id: user_id,
        res_id: Number(resId),
      });
      return newLike;
    }
  },

  unlike: async (req) => {
    const { user_id } = req.body;
    const { resId } = req.params;
    const [like] = await sequelize.query(
      `SELECT * FROM Res_Likes WHERE res_id = ${resId} AND user_id = ${user_id} LIMIT 1`
    );
    if (like.length === 0) {
      throw new BadRequestException("Chưa like trước đó");
    } else {
      const unlike = resLike.destroy({
        where: {
          user_id: user_id,
          res_id: Number(resId),
        },
      });
    }
  },

  getLikeByResId: async (req) => {
    const { resId } = req.params;

    const [resExist] = await sequelize.query(
      `SELECT * FROM Res_Likes WHERE res_id = ${resId}`
    );

    console.log({ resExist: resExist });

    if (resExist.length === 0) {
      throw new BadRequestException(
        "Không tìm thấy ghi chép like của nhà hàng này"
      );
    }

    const result = await resLike.findAll({
      where: {
        res_id: Number(resId),
      },
    });
    return result;
  },

  getLikeByUserId: async (req) => {
    const { userId } = req.params;

    const [userExist] = await sequelize.query(
      `SELECT * FROM Res_Likes WHERE user_id = ${userId}`
    );

    if (userExist.length === 0) {
      throw new BadRequestException(
        "Không tìm thấy ghi chép like của user này"
      );
    } else {
      const result = await resLike.findAll({
        where: {
          user_id: Number(userId),
        },
      });
      return result;
    }
  },
};

export default resLikeService;
