import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

function CaptainLogin() {
  const navigate = useNavigate();
  const [msg, setmsg] = useState("");
  const [formData, setfromData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setfromData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/captian/login`,
        formData,
        {
          withCredentials: true,
        }
      );
      console.log(res.status);
      console.log(res.data.message);
      setmsg(res.data.message);
      if (res.status == 201) {
        localStorage.setItem("captainToken", res.data.captainToken);

        navigate("/cap-home");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }

    setfromData({
      email: "",
      password: "",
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
          <h3 className="text-lg mb-1 font-semibold">Whats Your email</h3>
          <input
            required
            className="bg-[#eeeeee] px-4 py-3 rounded text-lg placeholder-gray-400 w-full mb-6"
            type="text"
            name="email"
            value={formData.email}
            placeholder="example@gmail.com"
            onChange={handleChange}
          />
          <h3 className="text-lg mb-1 font-semibold">Enter Password</h3>
          <input
            required
            className="bg-[#eeeeee] px-4 py-3 rounded text-lg placeholder-gray-400 w-full mb-6"
            type="password"
            name="password"
            value={formData.password}
            placeholder="password"
            onChange={handleChange}
          />
          <input
            className="bg-black text-white px-4 py-3 rounded text-lg font-semibold w-full mb-2"
            type="submit"
            value={"Login"}
          />
        </form>
        <p className="text-center ">
          join a fleet?{" "}
          <Link to={"/captain-register"} className="text-blue-400">
            Register as a captain
          </Link>
        </p>
      </div>
      <div>
        <Link
          to={"/login"}
          className="inline-block text-white font-semibold text-center bg-[#e36a32] px-4 py-3 rounded text-xl  w-full mb-4"
        >
          sign in as a User
        </Link>
      </div>
    </div>
  );
}

export default CaptainLogin;
