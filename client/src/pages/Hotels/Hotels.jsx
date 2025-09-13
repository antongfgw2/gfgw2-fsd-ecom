import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "../../utils/axios";
import { Link } from "react-router";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("/hotel/all", {
          headers: {
            Authorization: token,
          },
        });
        setHotels(data.hotels);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);

  return (
    <div>
      {hotels.map((hotel) => {
        return (
          <Link to={`/hotel/${hotel._id}`}>
            <div>
              <h2>{hotel.name}</h2>
              <p>{hotel.address}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Hotels;
