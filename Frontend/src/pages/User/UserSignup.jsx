import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

function UserSignup() {
  const navigate = useNavigate();
  const [formData, setfromData] = useState({
    email: "",
    password: "",
    FirstName: "",
    LastName: "",
  });
  const [msg, setmsg] = useState("");
  const [userData, setUserData] = useState({});
  const handleChange = (e) => {
    setfromData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = {
      FullName: {
        FirstName: formData.FirstName,
        LastName: formData.LastName,
      },
      email: formData.email,
      password: formData.password,
    };
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/auth/register`,
        user,
        {
          withCredentials: true,
        }
      );
      console.log(res.data.status);
      console.log(res.data.message);
      setmsg(res.data.message);
      if (res.data.status !== 400) {
        navigate("/login");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }

    setfromData({
      email: "",
      password: "",
      FirstName: "",
      LastName: "",
    });
    console.log(userData);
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
                className="bg-[#eeeeee] px-4 py-3 rounded text-lg placeholder-gray-400 w-full"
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
                className="bg-[#eeeeee] px-4 py-3 rounded text-lg placeholder-gray-400 w-full"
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
            className="bg-[#eeeeee] px-4 py-3 rounded text-lg placeholder-gray-400 w-full mb-6"
            type="email"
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
          <p className="text-red-500 text-center mb-4">{msg}</p>
          <input
            className="bg-black text-white px-4 py-3 rounded text-lg font-semibold w-full mb-2"
            type="submit"
            value={"Create account"}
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
          className="inline-block text-white font-semibold text-center bg-[#418951] px-4 py-3 rounded text-lg  w-full mb-4"
        >
          sign up as a captain
        </Link>
      </div>
    </div>
  );
}

export default UserSignup;
