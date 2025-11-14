import React, { useContext, useRef, useState } from "react";

import axios from "axios";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import LocationSearchpanel from "../../components/LocationSearchpanel";
import ChooseVehicle from "../../components/ChooseVehicle";
import ConfirmVehicle from "../../components/ConfirmVehicle";
import LookingForDriver from "../../components/LookingForDriver";
import WeatinForDriver from "../../components/WeatinForDriver";
import { SocketContext } from "../../context/SocketContext";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import LiveTracking from "../../components/LiveTracking";

function Home2() {
  const navigate = useNavigate();
  const [PickUpSeggestion, setPickUpSeggestion] = useState([]);
  const [destinationSuggestions, setdestinationSuggestions] = useState([]);
  const [fare, setfare] = useState({});
  const [vehicleType, setvehicleType] = useState(null);
  const [ActiveFild, setActiveFild] = useState(null);

  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanel, setvehiclePanel] = useState(false);
  const [ConfirmRidePanel, setConfirmRidePanel] = useState(false);
  const [VehicleFound, setVehicleFound] = useState(false);
  const [WaitingForDriver, setWaitingForDriver] = useState(false);
  const [formData, setformData] = useState({
    pickup: "",
    drop: "",
  });

  const [ride, setride] = useState({});

  const vehiclePanelRef = useRef(null);
  const ConfirmRidePanelRef = useRef(null);
  const vehicleFoundRef = useRef(null);
  const WaitingForDriverRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const { sendMessage, receiveMessage } = useContext(SocketContext);
  const [userid, setuserId] = useState(null);
  useEffect(() => {
    const userdata = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/users/profile`,
          { withCredentials: true }
        );
        setuserId(res.data.user._id);
      } catch (error) {
        console.log(error);
      }
    };
    userdata();
  }, []);

  useEffect(() => {
    if (userid) {
      sendMessage("join", { userId: userid, userType: "user" });
    }
  }, [userid]);

  receiveMessage("ride-confirmed", (data) => {
    console.log("Ride confirmed:", data);
    setVehicleFound(false);
    setWaitingForDriver(true);
    setride(data);
  });

  receiveMessage("ride-started", (data) => {
    console.log("Ride started:", data);
    setWaitingForDriver(false);
    navigate("/riding", { state: { ride: data } });
  });

  useGSAP(() => {
    if (panelOpen) {
      gsap.to(panelRef.current, {
        height: "65%",
        padding: 24,
      });
      gsap.to(closeRef.current, {
        opacity: 1,
      });
    } else {
      gsap.to(panelRef.current, {
        height: "0%",
        padding: 0,
      });
      gsap.to(closeRef.current, {
        opacity: 0,
      });
    }
  }, [panelOpen]);

  useGSAP(() => {
    if (vehiclePanel) {
      gsap.to(vehiclePanelRef.current, {
        y: 0,
      });
    } else {
      gsap.to(vehiclePanelRef.current, {
        y: "100%",
      });
    }
  }, [vehiclePanel]);

  useGSAP(() => {
    if (ConfirmRidePanel) {
      gsap.to(ConfirmRidePanelRef.current, {
        y: 0,
      });
    } else {
      gsap.to(ConfirmRidePanelRef.current, {
        y: "100%",
      });
    }
  }, [ConfirmRidePanel]);

  useGSAP(() => {
    if (VehicleFound) {
      gsap.to(vehicleFoundRef.current, {
        y: "0%",
      });
    } else {
      gsap.to(vehicleFoundRef.current, {
        y: "100%",
      });
    }
  }, [VehicleFound]);

  useGSAP(() => {
    if (WaitingForDriver) {
      gsap.to(WaitingForDriverRef.current, {
        y: 0,
      });
    } else {
      gsap.to(WaitingForDriverRef.current, {
        y: "100%",
      });
    }
  }, [WaitingForDriver]);

  const handleChange = async (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const SubmitHandler = (e) => {
    e.preventDefault();
    // setformData({
    //   pickup: "",
    //   drop: "",
    // });
  };

  const handlePickUpChange = async (e) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/map/get-suggestion`,
        {
          params: { query: formData.pickup },
          withCredentials: true,
        }
      );
      setPickUpSeggestion(res.data.predictions);
    } catch (err) {
      console.error(err);
    }
  };

  const handledestinationChange = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/map/get-suggestion`,
        {
          params: { query: formData.drop },
          withCredentials: true,
        }
      );
      setdestinationSuggestions(res.data.predictions);
    } catch (err) {
      console.error(err);
    }
  };

  const findTrip = async () => {
    console.log(formData);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/rides/get-fare`,
        {
          params: { pickup: formData.pickup, drop: formData.drop },
          withCredentials: true,
        }
      );
      setfare(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createRide = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/rides/create`,
        {
          pickup: formData.pickup,
          destination: formData.drop,
          vehicleType: vehicleType,
        },
        { withCredentials: true }
      );

      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className="h-screen w-full"
      onClick={(e) => {
        // setvehiclePanel(false);
      }}
    >
      <img
        className="w-16  absolute top-6 left-6"
        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
        alt=""
      />
      <div className=" h-screen w-full">
        {/* <img
          className="w-full h-screen object-cover"
          src="https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif"
          alt=""
        /> */}
        <LiveTracking />
      </div>
      <div className="h-screen absolute top-0 flex flex-col justify-end">
        <div className="p-5 bg-white h-[35%] relative">
          <i
            className="fa-solid fa-chevron-down text-2xl absolute right-6 top-6 opacity-0"
            ref={closeRef}
            onClick={() => {
              setPanelOpen(false);
            }}
          ></i>
          <h3 className="text-3xl font-semibold">Find a trip</h3>
          <form
            onSubmit={(e) => {
              SubmitHandler(e);
            }}
            className="relative"
          >
            <div className="line h-16 w-1 bg-gray-900 rounded-full absolute top-[25%] left-5"></div>
            <input
              className="px-12 py-2 bg-[#eee] w-full mt-5 rounded-lg text-base"
              type="text"
              name="pickup"
              placeholder="Add a pick-Up Location"
              onChange={(e) => {
                handleChange(e);
                handlePickUpChange();
                setPanelOpen(true);
                setdestinationSuggestions([]);
              }}
              value={formData.pickup}
              required
            />
            <input
              className="px-12 py-2  bg-[#eee] w-full mt-3 rounded-lg text-base"
              type="text"
              name="drop"
              placeholder="Enter your destination"
              onChange={(e) => {
                handleChange(e);
                setPanelOpen(true);
                handledestinationChange();
                setPickUpSeggestion([]);
              }}
              value={formData.drop}
              required
            />
            <input
              type="submit"
              className=" bg-black w-full text-xl text-white font-semibold mt-4 p-2 rounded-md"
              value="Find Trip"
              onClick={(e) => {
                e.stopPropagation();

                if (
                  Object.keys(formData.pickup).length > 0 &&
                  Object.keys(formData.pickup).length > 0
                ) {
                  findTrip();

                  setvehiclePanel(true);
                  setPanelOpen(false);
                }
              }}
            />
          </form>
        </div>
        <div className="h-0 bg-white  " ref={panelRef}>
          <LocationSearchpanel
            setPanelOpen={setPanelOpen}
            setvehiclePanel={setvehiclePanel}
            PickUpSeggestion={PickUpSeggestion}
            setPickUpSeggestion={setPickUpSeggestion}
            destinationSuggestions={destinationSuggestions}
            setdestinationSuggestions={setdestinationSuggestions}
            setformData={setformData}
          />
        </div>
        <div
          ref={vehiclePanelRef}
          className=" fixed bottom-0 z-10 bg-white w-full px-3 py-6 translate-y-full "
        >
          <ChooseVehicle
            setConfirmRidePanel={setConfirmRidePanel}
            fare={fare}
            setvehicleType={setvehicleType}
            vehicleType={vehicleType}
          />
        </div>
        <div
          ref={ConfirmRidePanelRef}
          className=" fixed bottom-0 z-10 bg-white w-full px-3 py-6 translate-y-full "
        >
          <ConfirmVehicle
            setVehicleFound={setVehicleFound}
            setvehiclePanel={setvehiclePanel}
            setConfirmRidePanel={setConfirmRidePanel}
            createRide={createRide}
            formData={formData}
            vehicleType={vehicleType}
            fare={fare}
          />
        </div>
        <div
          ref={vehicleFoundRef}
          className=" fixed bottom-0 z-10 bg-white w-full px-3 py-6 translate-y-full "
        >
          <LookingForDriver
            formData={formData}
            vehicleType={vehicleType}
            fare={fare}
          />
        </div>
        <div
          ref={WaitingForDriverRef}
          className=" fixed bottom-0 z-10 bg-white w-full px-3 py-6 translate-y-full"
        >
          <WeatinForDriver ride={ride} />
        </div>
      </div>
    </div>
  );
}

export default Home2;
