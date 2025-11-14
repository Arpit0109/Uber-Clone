import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { SocketContext } from "../../context/SocketContext";

function Riding() {
  const location = useLocation();
  const { ride } = location.state || {};

  const { sendMessage, receiveMessage } = useContext(SocketContext);
  const navigate = useNavigate();

  receiveMessage("ride-ended", () => {
    console.log("Ride ended hitt");

    navigate("/home");
  });

  return (
    <div className="h-screen">
      <Link
        to={"/home"}
        className=" fixed right-2 top-2 p-3 rounded-full bg-white"
      >
        <i class="fa-regular fa-house text-xl"></i>
      </Link>
      <div className=" h-1/2">
        <img
          className="w-full h-full object-cover"
          src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif"
          alt=""
        />
      </div>
      <div className="h-1/2 p-4">
        <div className="flex flex-col items-center justify-between gap-2">
          <div className="flex items-center justify-between w-full">
            <img
              className="h-20"
              src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1743773253/assets/5e/8ce23d-35fa-425d-a7d2-08a2826d04bc/original/UberBlackXL.png"
              alt=""
            />
            <div className=" text-right">
              <h2 className="text-lg font-medium">{`${ride?.captainId?.FullName?.FirstName} ${ride?.captainId?.FullName?.LastName}`}</h2>
              <h4 className="text-xl font-semibold -mt-1 -mb-1">
                {ride?.captainId?.vehicle?.plate}
              </h4>
              <p className="text-sm text-gray-600">Maruto suzuki Alto</p>
            </div>
          </div>
          <div className="w-full mt-5">
            <div className="flex items-center gap-5 p-3 border-b-2">
              <i className="fa-solid fa-location-pin text-lg"></i>
              <div>
                <h3 className="text-lg font-semibold">562/11-A</h3>
                <p className="text-sm -mt-1 text-gray-600">
                  {ride?.destination}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5 p-3 ">
              <i className="fa-solid fa-wallet text-lg"></i>
              <div>
                <h3 className="text-lg font-semibold ">$ {ride?.fare}</h3>
                <p className="text-sm -mt-1 text-gray-600">cash cash</p>
              </div>
            </div>
          </div>
          <button className="w-full block bg-green-600  text-white font-semibold p-2 rounded-full">
            Make a payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Riding;
