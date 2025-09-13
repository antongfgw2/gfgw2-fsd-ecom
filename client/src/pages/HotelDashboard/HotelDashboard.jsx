import React, { useState } from "react";
import { useEffect } from "react";
import OrderInfo from "../../components/OrderInfo/OrderInfo";
import axios from "../../utils/axios";

const HotelDashboard = () => {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("/hotel/orders", {
          headers: {
            Authorization: token,
          },
        });
        setOrders(data.orders);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);

  return (
    <div>
      <h1>Hotel Dashboard</h1>
      <OrderInfo orders={orders} />
    </div>
  );
};

export default HotelDashboard;
