const router = require("express").Router();
const allowedUsers = require("../middlewares/permissions");
const verifyToken = require("../middlewares/verify");
const Hotel = require("../models/Hotel");
const Order = require("../models/Order");

router.post("/create", verifyToken, allowedUsers([2]), async (req, res) => {
  try {
    const hotelData = await Hotel.create({
      name: req.body.name,
      user: req.userId,
      address: req.body.address,
    });
    res.json({ msg: "Hotel created" });
  } catch (error) {
    res.json({ error });
  }
});

router.put("/add-dish", verifyToken, allowedUsers([2]), async (req, res) => {
  try {
    const hotelData = await Hotel.findOneAndUpdate(
      {
        user: req.userId,
      },
      {
        $addToSet: { menu: req.body.dish },
      },
      {
        new: true,
      }
    );
    res.json({ msg: "Hotel updated", hotelData });
  } catch (error) {
    res.json({ error });
  }
});

router.get("/orders", verifyToken, allowedUsers([2]), async (req, res) => {
  try {
    const hotelInfo = await Hotel.findOne({ user: req.userId });

    const orders = await Order.find({ hotel: hotelInfo._id });

    return res.json({ orders });
  } catch (error) {
    res.json({ error });
  }
});

router.put(
  "/update-order/:orderId",
  verifyToken,
  allowedUsers([2]),
  async (req, res) => {
    try {
      const hotelInfo = await Hotel.findOne({ user: req.userId });
      const orderInfo = await Order.findById(req.params.orderId);

      if (String(hotelInfo._id) != String(orderInfo.hotel)) {
        return res.json({ msg: "Access denied for this activity" });
      }

      await Order.findByIdAndUpdate(
        req.params.orderId,
        {
          status: req.body.status,
        },
        { new: true }
      );
      return res.json({ msg: "Order has been updated" });
    } catch (error) {
      res.json({ error });
    }
  }
);

router.get("/all", verifyToken, async (req, res) => {
  try {
    const hotels = await Hotel.find().select("-menu -user");
    return res.json({ hotels });
  } catch (error) {
    res.json({ error });
  }
});

router.get("/info/:id", verifyToken, async (req, res) => {
  try {
    const hotelInfo = await Hotel.findById(req.params.id);

    return res.json({ hotelInfo });
  } catch (error) {
    res.json({ error });
  }
});

module.exports = router;
