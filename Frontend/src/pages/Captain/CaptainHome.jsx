import React, { useRef, useState } from "react";
import { Link } from "react-router";
import CaptainDetails from "./CaptainDetails";
import RidePopUp from "../../components/RidePopUp";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ConfirmRidePopUp from "../../components/ConfirmRidePopUp";
import axios from "axios";
import { useEffect } from "react";
import { useContext } from "react";
import { SocketContext } from "../../context/SocketContext";
import { Socket } from "socket.io-client";

function CaptainHome() {
  const { sendMessage, receiveMessage } = useContext(SocketContext);
  const [userid, setuserId] = useState(null);

  // userdata  = ridedata
  const [userData, setuserData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/captianData/profile`,
          {
            withCredentials: true,
          }
        );
        setuserId(res.data.captain._id);

        setCaptainData(res.data.captain.FullName);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (userid) {
      sendMessage("join", { userId: userid, userType: "captain" });

      const updateLocation = () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              sendMessage("update-location-captain", {
                userId: userid,
                location: {
                  ltd: position.coords.latitude,
                  lng: position.coords.longitude,
                },
              });
            },
            (error) => {
              console.error("Error getting location:", error);
            }
          );
        } else {
          console.log("Geolocation is not supported by this browser.");
        }
      };

      const localInterval = setInterval(updateLocation, 10000); // Update every 10 seconds
      updateLocation();

      return () => clearInterval(localInterval);
    }
  }, [userid]);

  receiveMessage("new-ride", (data) => {
    console.log(data);
    setuserData(data);
    setRidePopUp(true);
  });

  const confirmRide = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/rides/confirm`,
        { rideId: userData._id, captainId: userid },
        { withCredentials: true }
      );
      console.log("response:", res);

      setRidePopUp(false);
      setConfirmridePopUpPanel(true);
    } catch (err) {
      console.error("Error confirming ride:", err);
    }
  };

  //panels
  const [ridePopUp, setRidePopUp] = useState(false);
  const [ConfirmridePopUpPanel, setConfirmridePopUpPanel] = useState(false);
  const [CaptainData, setCaptainData] = useState({});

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
    <div>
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
        <CaptainDetails CaptainData={CaptainData} />
      </div>
      <div
        ref={RidePopUpRef}
        className=" fixed bottom-0 z-10 bg-white translate-y-full w-full px-3 py-6 "
      >
        <RidePopUp
          setRidePopUp={setRidePopUp}
          setConfirmridePopUpPanel={setConfirmridePopUpPanel}
          userData={userData}
          confirmRide={confirmRide}
        />
      </div>
      <div
        ref={ConfirmRideRef}
        className=" fixed bottom-0 z-10 bg-white translate-y-full w-full h-full px-3 py-6 "
      >
        <ConfirmRidePopUp
          setRidePopUp={setRidePopUp}
          userData={userData}
          setConfirmridePopUpPanel={setConfirmridePopUpPanel}
        />
      </div>
    </div>
  );
}

export default CaptainHome;
