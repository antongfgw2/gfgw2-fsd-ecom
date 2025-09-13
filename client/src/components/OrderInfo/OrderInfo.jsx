import axios from "../../utils/axios";
import React from "react";
import { ToastContainer, toast } from "react-toastify";

const OrderInfo = ({ orders }) => {
  const updateOrder = async (status, orderId) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.put(
        `/hotel/update-order/${orderId}`,
        { status },
        {
          headers: {
            Authorization: token,
          },
        }
      );
      if (status == 2) {
        toast.success(data.msg, {
          position: "top-center",
        });
      } else {
        toast.error(data.msg, {
          position: "top-center",
        });
      }
    } catch (error) {}
  };

  return (
    <div>
      <ToastContainer />
      {orders?.map((order, index) => {
        return (
          <div key={order._id}>
            <h2>Order no: {index + 1}</h2>
            <h3>Total: {order.total}</h3>
            {order?.orderInfo?.map((food) => {
              return (
                <div key={food._id}>
                  <p>
                    Name: <strong>{food.name}</strong>
                  </p>
                  <p>
                    Price: <strong>{food.price}</strong>
                  </p>
                  {/* <img width={200} src={food.image} alt="" /> */}
                </div>
              );
            })}
            <button onClick={() => updateOrder(2, order._id)}>Accept</button>
            <button onClick={() => updateOrder(3, order._id)}>Reject</button>
          </div>
        );
      })}
    </div>
  );
};

export default OrderInfo;
