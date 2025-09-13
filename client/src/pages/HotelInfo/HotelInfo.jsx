import axios from "../../utils/axios";
import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch } from "react-redux";
import { addToCart, saveHotelId } from "../../slices/cart";

const HotelInfo = () => {
  const [hotelInfo, setHotelInfo] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    const getData = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(`/hotel/info/${id}`, {
          headers: {
            Authorization: token,
          },
        });
        setHotelInfo(data.hotelInfo);
      } catch (error) {
        console.log(error);
      }
    };
    getData();
  }, []);

  const dispatch = useDispatch();

  const add = (food) => {
    dispatch(addToCart(food));
    dispatch(saveHotelId(id));
  };

  return (
    <div>
      {hotelInfo?.menu?.map((food) => {
        return (
          <div>
            <p>
              Name: <strong>{food.name}</strong>
            </p>
            <p>
              Price: <strong>{food.price}</strong>
            </p>
            <p>
              Rating: <strong>{food.rating}</strong>
            </p>
            <button onClick={() => add(food)}>Add to Cart</button>
          </div>
        );
      })}
    </div>
  );
};

export default HotelInfo;
