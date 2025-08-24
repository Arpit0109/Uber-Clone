import React from "react";
import { Link } from "react-router";

function FinishRIde() {
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-8">Confirm this Ride Start</h3>
      <div className="flex items-center justify-between bg-yellow-400 p-3 rounded-xl">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src="https://static1.cbrimages.com/wordpress/wp-content/uploads/2020/02/obito-as-tobi.jpg"
            alt=""
          />
          <h2 className="text-xl  font-medium">Arpit Patil</h2>
        </div>
        <h5 className="text-lg font-bold">2.2 KM</h5>
      </div>

      <div className="flex flex-col items-center justify-between gap-2">
        <div className="w-full mt-5">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-dot text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">
                Kankarniya Talab,Nagpur
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-pin text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">
                Kankarniya Talab,Nagpur
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="fa-solid fa-wallet text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">$192</h3>
              <p className="text-sm mt-1 text-gray-600">cash cash</p>
            </div>
          </div>
        </div>
        <div className=" mt-5 w-full">
          <Link
            to={"/cap-home"}
            className=" bg-green-600 flex justify-center  text-white font-semibold p-3 rounded-lg w-full mt-5"
          >
            Finish Ride{" "}
          </Link>
          <p className=" text-xs mt-10 text-center">
            Click on Finish ride button if you have completed payment
          </p>
        </div>
      </div>
    </div>
  );
}

export default FinishRIde;
