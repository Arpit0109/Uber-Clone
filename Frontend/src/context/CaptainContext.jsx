import React, { createContext } from "react";
export const CaptainDataContect = createContext();

function CaptainContext({ children }) {
  return <CaptainDataContect.Provider>{children}</CaptainDataContect.Provider>
}

export default CaptainContext;
