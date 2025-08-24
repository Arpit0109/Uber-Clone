import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

function UserLogin() {
  const navigate = useNavigate();
  const [formData, setfromData] = useState({
    email: "",
    password: "",
  });
  const handleChange = async (e) => {
    setfromData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/auth/login`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (res.status == 201) {
        localStorage.setItem("token", res.data.token);
        navigate("/home");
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
          New here?{" "}
          <Link to={"/register"} className="text-blue-400">
            Creat new Account
          </Link>
        </p>
      </div>
      <div>
        <Link
          to={"/Captain-login"}
          className="inline-block text-white font-semibold text-center bg-[#418951] px-4 py-3 rounded text-lg  w-full mb-4"
        >
          sign in as a captain
        </Link>
      </div>
    </div>
  );
}

export default UserLogin;
