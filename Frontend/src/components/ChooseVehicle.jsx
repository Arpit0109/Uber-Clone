import React, { useContext } from "react";

export default function ChooseVehicle({
  setConfirmRidePanel,
  fare,
  setvehicleType,
}) {
  return (
    <>
      <h3 className="text-2xl font-semibold mb-5">Choose a vehicle</h3>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setConfirmRidePanel(true);
          setvehicleType("car");
        }}
        className="flex active:border-2  bg-gray-100 rounded-xl items-center p-3 mb-2"
      >
        <img
          className="h-14"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1743773253/assets/5e/8ce23d-35fa-425d-a7d2-08a2826d04bc/original/UberBlackXL.png"
          alt=""
        />
        <div className="w-1/2 ml-2">
          <h4 className=" font-medium text-xl">
            UberGo{" "}
            <span>
              <i className="fa-solid fa-user text-base"></i>4
            </span>
          </h4>
          <h5 className=" font-medium text-sm ">2 min away</h5>
          <p className=" font-normal text-xs text-gray-600">
            Afforadble,compartable
          </p>
        </div>
        <h2 className="text-lg font-semibold">
          ₹{`${fare.car == {} ? "loading.." : fare.car}`}
        </h2>
      </div>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setConfirmRidePanel(true);
          setvehicleType("motorcycle");
        }}
        className="flex active:border-2  bg-gray-100 rounded-xl items-center justify-between p-3 mb-2"
      >
        <img
          className="h-14"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_Orange_312x208_pixels_Mobile.png"
          alt=""
        />
        <div className="w-1/2 ml-2">
          <h4 className=" font-medium text-xl">
            MotoGo{" "}
            <span>
              <i className="fa-solid fa-user text-base"></i>1
            </span>
          </h4>
          <h5 className=" font-medium text-sm ">2 min away</h5>
          <p className=" font-normal text-xs text-gray-600">
            Afforadble,compartable
          </p>
        </div>
        <h2 className="text-lg font-semibold">
          ₹{`${fare.motorcycle == {} ? "loading.." : fare.motorcycle}`}
        </h2>
      </div>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setConfirmRidePanel(true);
          setvehicleType("auto");
        }}
        className="flex active:border-2  bg-gray-100 rounded-xl items-center justify-between p-3 mb-2"
      >
        <img
          className="h-14"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png"
          alt=""
        />
        <div className="w-1/2 ml-2">
          <h4 className=" font-medium text-xl">
            UberAuto{" "}
            <span>
              <i className="fa-solid fa-user text-base"></i>3
            </span>
          </h4>
          <h5 className=" font-medium text-sm ">2 min away</h5>
          <p className=" font-normal text-xs text-gray-600">
            Afforadble,compartable
          </p>
        </div>
        <h2 className="text-lg font-semibold">
          ₹{`${fare.auto == {} ? "loading.." : fare.auto}`}
        </h2>
      </div>
    </>
  );
}
