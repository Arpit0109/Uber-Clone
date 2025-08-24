import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

function CaptainSignup() {
  const navigate = useNavigate();
  const [msg, setmsg] = useState("");
  const [formData, setfromData] = useState({
    email: "",
    password: "",
    FirstName: "",
    color: "",
    plate: "",
    capacity: "",
    vehicleType: "",
  });
  const handleChange = (e) => {
    setfromData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const Captain = {
      FullName: {
        FirstName: formData.FirstName,
        LastName: formData.LastName,
      },
      email: formData.email,
      password: formData.password,
      vehicle: {
        color: formData.color,
        plate: formData.plate,
        capacity: formData.capacity,
        vehicleType: formData.vehicleType,
      },
    };
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/captian/register`,
        Captain,
        {
          withCredentials: true,
        }
      );
      console.log(res.status);
      console.log(res.data.message);
      setmsg(res.data.message);
      if (res.status == 201) {
        navigate("/captain-login");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }

    setfromData({
      email: "",
      password: "",
      FirstName: "",
      LastName: "",
      color: "",
      plate: "",
      capacity: "",
      vehicleType: "",
    });
  };
  return (
    <div className="p-7 h-screen flex flex-col justify-between">
      <div className="mb-2">
        <img
          className="w-16 mb-8"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
          alt=""
        />
        <form onSubmit={handleSubmit}>
          <div className="flex items-center w-full gap-2 mb-6">
            <div>
              <h3 className="text-lg mb-1 font-semibold">FirstName</h3>
              <input
                required
                className="bg-[#eeeeee] px-4 py-2 rounded text-lg placeholder-gray-400 w-full"
                type="text"
                name="FirstName"
                value={formData.FirstName}
                placeholder="First Name"
                onChange={handleChange}
              />
            </div>
            <div>
              <h3 className="text-lg mb-1 font-semibold">LastName</h3>
              <input
                required
                className="bg-[#eeeeee] px-4 py-2 rounded text-lg placeholder-gray-400 w-full"
                type="text"
                name="LastName"
                value={formData.LastName}
                placeholder="Last Name"
                onChange={handleChange}
              />
            </div>
          </div>
          <h3 className="text-lg mb-1 font-semibold">Whats Your email</h3>
          <input
            required
            className="bg-[#eeeeee] px-3 py-2 rounded text-lg placeholder-gray-400 w-full mb-6"
            type="email"
            name="email"
            value={formData.email}
            placeholder="example@gmail.com"
            onChange={handleChange}
          />
          <h3 className="text-lg mb-1 font-semibold">Enter Password</h3>
          <input
            required
            className="bg-[#eeeeee] px-4 py-2 rounded text-lg placeholder-gray-400 w-full mb-6"
            type="password"
            name="password"
            value={formData.password}
            placeholder="password"
            onChange={handleChange}
          />
          <h3 className="text-lg mb-2 font-semibold">Vehicle information</h3>
          <div className="flex items-center w-full gap-2 mb-6">
            <div>
              <input
                required
                className="bg-[#eeeeee] px-4 py-2 rounded text-lg placeholder-gray-400 w-full"
                type="text"
                name="color"
                value={formData.color}
                placeholder="Vehicle Color"
                onChange={handleChange}
              />
            </div>
            <div>
              <input
                required
                className="bg-[#eeeeee] px-4 py-2 rounded text-lg placeholder-gray-400 w-full"
                type="text"
                name="plate"
                value={formData.plate}
                placeholder="Vehicle plate"
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="flex items-center w-full gap-2 mb-6">
            <div className="w-full">
              <input
                required
                className="bg-[#eeeeee] px-4 py-2 rounded text-lg placeholder-gray-400 w-full"
                type="number"
                name="capacity"
                value={formData.capacity}
                placeholder="Vehicle capacity"
                onChange={handleChange}
              />
            </div>
            <div className="w-full">
              <select
                className="bg-[#eeeeee] border border-gray-300 px-4 py-2 rounded-lg text-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
                name="vehicleType"
                onChange={handleChange}
                value={formData.vehicleType}
              >
                <option value="" disabled hidden>
                  🚗 Select Vehicle
                </option>
                <option value="car">🚗 Car</option>
                <option value="motorcycle">🏍️ Motorcycle</option>
                <option value="auto">🛺 Auto</option>
              </select>
            </div>
          </div>

          <input
            className="bg-black text-white px-4 py-2 rounded text-lg font-semibold w-full mb-2"
            type="submit"
            value={"Create new Captain"}
          />
        </form>
        <p className="text-center ">
          All ready have a Account?{" "}
          <Link to={"/login"} className="text-blue-400">
            Sign in
          </Link>
        </p>
      </div>
      <div>
        <Link
          to={"/Captain-register"}
          className="inline-block text-white font-semibold text-center bg-[#418951] px-4 py-2 rounded text-lg  w-full mb-4"
        >
          sign in as a captain
        </Link>
      </div>
    </div>
  );
}

export default CaptainSignup;
