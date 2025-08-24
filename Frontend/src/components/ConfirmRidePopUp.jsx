import React, { useState } from "react";
import { Link } from "react-router";

function ConfirmRidePopUp({ setConfirmridePopUpPanel, setRidePopUp }) {
  const [Otp, setOtp] = useState("");
  const submithandle = (e) => {
    e.preventDefault();
    console.log(Otp);
    setOtp("");
  };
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
        <h5 className="text-lg font-semibold">2.2k</h5>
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
          <form
            onSubmit={(e) => {
              submithandle(e);
            }}
            className=""
          >
            <input
              type="text"
              className="px-6 py-4 bg-[#eee] w-full mt-5 rounded-lg text-base "
              placeholder="Enter Your OTP"
              value={Otp}
              onChange={(e) => {
                setOtp(e.target.value);
              }}
            />
            <Link
              to={"/captain-riding"}
              className=" bg-green-600 flex justify-center  text-white font-semibold p-3 rounded-lg w-full mt-5"
            >
              Confirm{" "}
            </Link>
            <button
              onClick={() => {
                setRidePopUp(false);
                setConfirmridePopUpPanel(false);
              }}
              className=" block bg-red-600  text-white font-semibold p-3 rounded-lg w-full mt-2"
            >
              Cancle{" "}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ConfirmRidePopUp;
