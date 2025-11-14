import axios from "axios";
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router";

function FinishRIde({ ride }) {
  const navigate = useNavigate();
  const endRide = async () => {
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/rides/end-ride`,
      {
        rideId: ride._id,
      },
      { withCredentials: true }
    );
    console.log(res);
    if (res.status === 200) {
      navigate("/cap-home");
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-semibold mb-8">Finish the Ride</h3>
      <div className="flex items-center justify-between bg-yellow-400 p-3 rounded-xl">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src="https://static1.cbrimages.com/wordpress/wp-content/uploads/2020/02/obito-as-tobi.jpg"
            alt=""
          />
          <h2 className="text-xl  font-medium">{`${ride?.userId?.FullName?.FirstName} ${ride?.userId?.FullName?.LastName}`}</h2>
        </div>
        <h5 className="text-lg font-bold">{ride?.distance}</h5>
      </div>

      <div className="flex flex-col items-center justify-between gap-2">
        <div className="w-full mt-5">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-dot text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">{ride?.pickUp}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-pin text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">{ride?.destination}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="fa-solid fa-wallet text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">₹{ride?.fare}</h3>
              <p className="text-sm mt-1 text-gray-600">cash cash</p>
            </div>
          </div>
        </div>
        <div className=" mt-5 w-full">
          <button
            onClick={endRide}
            className=" bg-green-600 flex justify-center  text-white font-semibold p-3 rounded-lg w-full mt-5"
          >
            Finish Ride{" "}
          </button>
          <p className=" text-xs mt-10 text-center">
            Click on Finish ride button if you have completed payment
          </p>
        </div>
      </div>
    </div>
  );
}

export default FinishRIde;
