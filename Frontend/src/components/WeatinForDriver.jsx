import React from "react";

function WeatinForDriver({ ride }) {
  return (
    <>
      <h3 className="text-2xl font-semibold mb-5"> Driver found</h3>

      <div className="flex flex-col items-center justify-between gap-2">
        <div className="flex items-center justify-between w-full">
          <img
            className="h-20"
            src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1743773253/assets/5e/8ce23d-35fa-425d-a7d2-08a2826d04bc/original/UberBlackXL.png"
            alt=""
          />
          <div className=" text-right">
            <h2 className="text-lg font-medium">
              {`${ride?.captainId?.FullName?.FirstName} ${ride?.captainId?.FullName?.LastName}`}
            </h2>
            <h4 className="text-xl font-semibold -mt-1 -mb-1">
              {ride.captainId?.vehicle?.plate}
            </h4>
            <p className="text-sm text-gray-600">Maruto suzuki Alto</p>
            <h1 className=" text-lg font-semibold">{ride.otp}</h1>
          </div>
        </div>
        <div className="w-full mt-5">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-dot text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">{ride.pickUp}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-pin text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">{ride.destination}</p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="fa-solid fa-wallet text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">₹{ride.fare}</h3>
              <p className="text-sm mt-1 text-gray-600">cash cash</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default WeatinForDriver;
