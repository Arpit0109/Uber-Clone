import React from "react";
import { Link } from "react-router-dom";

function ConfirmVehicle({
  setVehicleFound,
  setvehiclePanel,
  setConfirmRidePanel,
  createRide,
  formData,
  fare,
  vehicleType,
}) {
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-5">Confirm your Ride</h3>
      <div className="flex flex-col items-center justify-between gap-2">
        <img
          className="h-22"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1743773253/assets/5e/8ce23d-35fa-425d-a7d2-08a2826d04bc/original/UberBlackXL.png"
          alt=""
        />
        <div className="w-full mt-5">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-dot text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">{formData.pickup}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-pin text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">{formData.drop}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="fa-solid fa-wallet text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">₹{fare[vehicleType]}</h3>
              <p className="text-sm mt-1 text-gray-600">cash cash</p>
            </div>
          </div>
        </div>
        <div className="w-full">
          <button
            onClick={() => {
              setVehicleFound(true);
              setvehiclePanel(false);
              setConfirmRidePanel(false);
              createRide();
            }}
            className="w-full block bg-green-600  text-white font-semibold p-2 rounded-full"
          >
            Confirm{" "}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmVehicle;
