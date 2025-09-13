const router = require("express").Router();
const verifyToken = require("../middlewares/verify");
const allowedUsers = require("../middlewares/permissions");
const Order = require("../models/Order");
const Hotel = require("../models/Hotel");

router.post("/create", verifyToken, allowedUsers([3]), async (req, res) => {
  try {
    const hotelInfo = await Hotel.findById(req.body.hotel);
    const orderInfo = req.body.orderInfo;

    const foodInfo = hotelInfo.menu.filter((food) => {
      return orderInfo.includes(String(food._id));
    });

    const totalPrice = foodInfo.reduce((total, item) => total + item.price, 0);
    const orderData = await Order.create({
      orderInfo: foodInfo,
      user: req.userId,
      hotel: req.body.hotel,
      total: totalPrice,
    });
    res.json({ msg: "Order created", orderData });
  } catch (error) {
    res.json({ error });
  }
});

module.exports = router;
