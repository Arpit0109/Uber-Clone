import React from "react";

function LocationSearchpanel({
  setvehiclePanel,
  setPanelOpen,
  PickUpSeggestion,
  setPickUpSeggestion,
  destinationSuggestions,
  setdestinationSuggestions,
}) {
  const Localtion = [
    "24B,near kapurs cafe,sheriyancec coading school",
    "20C,near kapurs cafe,sheriyancec coading school",
    "18A,near kapurs cafe,sheriyancec coading school",
    "16E,near kapurs cafe,sheriyancec coading school",
  ];
  return (
    <div>
      {(destinationSuggestions.length
        ? destinationSuggestions
        : PickUpSeggestion
      ).map((suggestion) => {
        console.log(destinationSuggestions);

        return (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setvehiclePanel(true);
              setPanelOpen(false);
              setPickUpSeggestion([]);
              if (destinationSuggestions.length) {
                setPickUpSeggestion([]);
              }
              if (PickUpSeggestion.length) {
                setdestinationSuggestions([]);
              }
            }}
            className="flex items-start w-auto  h-auto justify-start gap-4 mb-6 active:border-black -2 p-3 border-2 border-gray-100 rounded-2xl"
          >
            <h2 className="bg-[#eeeeee] h-10 min-w-14 flex justify-center items-center rounded-full">
              <i className="fa-solid fa-location-dot text-lg"></i>
            </h2>
            <h4 className="font-medium  ">{suggestion.description}</h4>
          </div>
        );
      })}
    </div>
  );
}

export default LocationSearchpanel;
