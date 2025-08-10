import React, { useContext } from "react";
import { Link } from "react-router";
import { UserDataContect } from "../context/UserContext";

function Home() {
  return (
    <div className="h-screen w-full bg-red-400 flex flex-col justify-between bg-cover  bg-[url('https://miro.medium.com/v2/resize:fit:1100/format:webp/0*yOIiq8JQtkyFu39K')]">
      <img
        className="w-16 ml-4 mt-4"
        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
        alt=""
      />
      <div className="bg-white px-4 py-6 flex flex-col gap-3">
        <h2 className="text-3xl font-semibold">Get Start Wiht Uber</h2>
        <Link
          to={"/login"}
          className="text-xl bg-black inline-block text-center text-white px-3 py-3 w-full"
        >
          Contine
        </Link>
      </div>
    </div>
  );
}

export default Home;
