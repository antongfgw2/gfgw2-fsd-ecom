import axios from "../../utils/axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart } from "../../slices/cart";
import { ToastContainer, toast } from "react-toastify";

const Cart = () => {
  const cart = useSelector((state) => state.cartInfo.cart);
  const hotelId = useSelector((state) => state.cartInfo.hotelId);

  const dispatch = useDispatch();

  const remove = (food) => {
    dispatch(removeFromCart(food._id));
  };

  const placeOrder = async () => {
    const orderInfo = cart.map((food) => food._id);
    const token = localStorage.getItem("token");

    try {
      const { data } = await axios.post(
        "/order/create",
        {
          orderInfo,
          hotel: hotelId,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );
      toast.success(data.msg, {
        position: "top-center",
      });
      dispatch(clearCart());
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <ToastContainer />
      {cart?.map((food) => {
        return (
          <div key={food._id}>
            <p>
              Name: <strong>{food.name}</strong>
            </p>
            <p>
              Price: <strong>{food.price}</strong>
            </p>
            <p>
              Rating: <strong>{food.rating}</strong>
            </p>
            <button onClick={() => remove(food)}>Remove From Cart</button>
          </div>
        );
      })}

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
};

export default Cart;
