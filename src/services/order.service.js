import { BadRequestException } from "../common/helpers/status-code-response.helper.js";
import sequelize from "../common/sequelize/connect.sequelize.js";
import orderDetail from "../models/order.model.js";

const orderService = {
  order: async (req) => {
    const { user_id, food_id, amount, arr_sub_id } = req.body;

    // kiểm tra id user và id food
    const [orderFoodId] = await sequelize.query(
      `SELECT * FROM Foods WHERE food_id = ${food_id}`
    );
    const [orderUserId] = await sequelize.query(
      `SELECT * FROM Users WHERE user_id = ${user_id}`
    );

    if (orderFoodId.length === 0 || orderUserId.length === 0) {
      throw new BadRequestException("User/Món ăn không tồn tại");
    } else {
      // xử lý mã đơn hàng
      const lastOrder = await orderDetail.findOne({
        order: [["code", "DESC"]],
      });
      const { code } = lastOrder;
      const newCode = Number(code.slice(-3));
      const newOrder = await orderDetail.create({
        user_id: user_id,
        food_id: food_id,
        amount: amount,
        code: `ORD${String(newCode + 1).padStart(3, "0")}`,
        arr_sub_id: arr_sub_id,
      });
      return newOrder;
    }
  },
};

export default orderService;
