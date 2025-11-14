import React from "react";

function CaptainDetails({ CaptainData }) {
  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center justify-between gap-4">
          <img
            className="h-12 w-12 object-cover rounded-full "
            src="https://static1.cbrimages.com/wordpress/wp-content/uploads/2020/02/obito-as-tobi.jpg"
            alt=""
          />
          <h4 className="text-lg font-medium">
            {" "}
            {CaptainData.FirstName} {CaptainData.LastName}
          </h4>
        </div>
        <div>
          <h4 className="text-xl font-semibold">$295.90</h4>
          <p className="text-sm text-gray-600">Earned</p>
        </div>
      </div>
      <div className="flex justify-center items-center gap-5 p-3 bg-gray-100 rounded-2xl">
        <div className="text-center ">
          <i className="text-3xl mb-2 font-thin fa-solid fa-clock"></i>
          <h5 className=" text-lg font-medium">10.2</h5>
          <p className="text-sm text-gray-600">Hourse Online</p>
        </div>
        <div className="text-center">
          <i className="text-3xl mb-2 font-thin fa-solid fa-gauge-high"></i>
          <h5 className=" text-lg font-medium">10.2</h5>
          <p className="text-sm text-gray-600">Hourse Online</p>
        </div>
        <div className="text-center">
          <i className="text-3xl mb-2 font-thin fa-solid fa-book"></i>
          <h5 className=" text-lg font-medium">10.2</h5>
          <p className="text-sm text-gray-600">Hourse Online</p>
        </div>
      </div>
    </>
  );
}

export default CaptainDetails;
