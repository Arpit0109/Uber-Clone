import React, { useRef, useState } from "react";
import { Link } from "react-router";
import CaptainDetails from "./CaptainDetails";
import RidePopUp from "../../components/RidePopUp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ConfirmRidePopUp from "../../components/ConfirmRidePopUp";

function CaptainHome() {
  //panels
  const [ridePopUp, setRidePopUp] = useState(true);
  const [ConfirmridePopUpPanel, setConfirmridePopUpPanel] = useState(false);

  //ref
  const RidePopUpRef = useRef(null);
  const ConfirmRideRef = useRef(null);

  useGSAP(() => {
    if (ridePopUp) {
      gsap.to(RidePopUpRef.current, {
        y: 0,
      });
    } else {
      gsap.to(RidePopUpRef.current, {
        y: "100%",
      });
    }
  }, [ridePopUp]);
  useGSAP(() => {
    if (ConfirmridePopUpPanel) {
      gsap.to(ConfirmRideRef.current, {
        y: 0,
      });
    } else {
      gsap.to(ConfirmRideRef.current, {
        y: "100%",
      });
    }
  }, [ConfirmridePopUpPanel]);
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
      <div className=" h-1/2">
        <img
          className="w-full h-full object-cover"
          src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif"
          alt=""
        />
      </div>
      <div className="h-1/2 p-4 ">
        <CaptainDetails />
      </div>
      <div
        ref={RidePopUpRef}
        className=" fixed bottom-0 z-10 bg-white translate-y-full w-full px-3 py-6 "
      >
        <RidePopUp
          setRidePopUp={setRidePopUp}
          setConfirmridePopUpPanel={setConfirmridePopUpPanel}
        />
      </div>
      <div
        ref={ConfirmRideRef}
        className=" fixed bottom-0 z-10 bg-white translate-y-full w-full h-full px-3 py-6 "
      >
        <ConfirmRidePopUp
          setRidePopUp={setRidePopUp}
          setConfirmridePopUpPanel={setConfirmridePopUpPanel}
        />
      </div>
    </div>
  );
}

export default CaptainHome;
