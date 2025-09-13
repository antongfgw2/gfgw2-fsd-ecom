const router = require("express").Router();
const userRouter = require("./user");
const hotelRouter = require("./hotel");
const orderRouter = require("./order");

router.use("/user", userRouter);
router.use("/hotel", hotelRouter);
router.use("/order", orderRouter);

module.exports = router;
