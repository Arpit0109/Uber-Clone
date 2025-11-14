import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import FinishRIde from "../../components/FinishRIde";

function CaptainRiding() {
  const [finshRide, setFinishRide] = useState(false);
  const finishRideRef = useRef(null);

  const location = useLocation();
  const { ride } = location.state || {};

  useGSAP(() => {
    if (finshRide) {
      gsap.to(finishRideRef.current, {
        y: 0,
      });
    } else {
      gsap.to(finishRideRef.current, {
        y: "100%",
      });
    }
  }, [finshRide]);
  return (
    <div className="h-screen">
      <div className=" fixed top-0 flex items-center justify-between w-full p-2">
        <img
          className="h-6"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
          alt=""
        />
        <Link to={"/home"} className=" p-2 rounded-full bg-white">
          <i className="fa-solid fa-arrow-right-from-bracket text-lg font-semibold"></i>
        </Link>
      </div>
      <div className=" h-4/5">
        <img
          className="w-full h-full object-cover"
          src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif"
          alt=""
        />
      </div>
      <div className="h-1/5 p-6 flex items-center justify-between bg-yellow-400 ">
        <h4 className="text-xl font-semibold w-full">4 km away</h4>
        <button
          onClick={() => {
            setFinishRide(true);
          }}
          className=" block bg-green-600  text-white font-semibold p-2 rounded-full w-full"
        >
          {" "}
          Complete Ride
        </button>
      </div>
      <div
        ref={finishRideRef}
        className=" fixed bottom-0 z-10 bg-white w-full px-3 py-6 translate-y-full "
      >
        <FinishRIde ride={ride} />
      </div>
    </div>
  );
}

export default CaptainRiding;
