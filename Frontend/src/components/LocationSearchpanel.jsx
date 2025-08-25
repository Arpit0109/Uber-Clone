import React from "react";

function LocationSearchpanel({
  setvehiclePanel,
  setPanelOpen,
  PickUpSeggestion,
  setPickUpSeggestion,
  destinationSuggestions,
  setdestinationSuggestions,
  setformData,
}) {
  return (
    <div>
      {(destinationSuggestions.length
        ? destinationSuggestions
        : PickUpSeggestion
      ).map((suggestion) => {
        return (
          <div
            onClick={(e) => {
              e.stopPropagation();
              // setvehiclePanel(true);
              // setPanelOpen(false);
              if (destinationSuggestions.length) {
                setformData((prev) => ({
                  ...prev,
                  drop: suggestion.description,
                }));
              }
              if (PickUpSeggestion.length) {
                setformData((prev) => ({
                  ...prev,
                  pickup: suggestion.description,
                }));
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
