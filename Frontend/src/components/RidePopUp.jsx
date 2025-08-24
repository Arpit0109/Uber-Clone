import React from "react";

function RidePopUp({ setRidePopUp, setConfirmridePopUpPanel }) {
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-8">New Ride Available!</h3>
      <div className="flex items-center justify-between bg-yellow-400 p-3 rounded-xl">
        <div className="flex items-center gap-3 ">
          <img
            className="h-12 w-12 object-cover rounded-full"
            src="https://static1.cbrimages.com/wordpress/wp-content/uploads/2020/02/obito-as-tobi.jpg"
            alt=""
          />
          <h2 className="text-xl  font-medium">Arpit Patil</h2>
        </div>
        <h5 className="text-lg font-semibold">2.2k</h5>
      </div>

      <div className="flex flex-col items-center justify-between gap-2">
        <div className="w-full mt-5">
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-dot text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">
                Kankarniya Talab,Nagpur
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 border-b-2">
            <i className="fa-solid fa-location-pin text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">562/11-A</h3>
              <p className="text-sm mt-1 text-gray-600">
                Kankarniya Talab,Nagpur
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5 p-3 ">
            <i className="fa-solid fa-wallet text-lg"></i>
            <div>
              <h3 className="text-lg font-semibold">$192</h3>
              <p className="text-sm mt-1 text-gray-600">cash cash</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setConfirmridePopUpPanel(true);
            setRidePopUp(false);
          }}
          className=" block bg-green-600  text-white font-semibold p-2 rounded-full w-full"
        >
          Accept{" "}
        </button>
        <button
          onClick={() => {
            setRidePopUp(false);
          }}
          className=" block bg-gray-300  text-gray-700 font-semibold p-2 rounded-full w-full"
        >
          ignore{" "}
        </button>
      </div>
    </div>
  );
}

export default RidePopUp;
