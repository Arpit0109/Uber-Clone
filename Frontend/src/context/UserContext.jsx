import React, { createContext, useRef } from "react";

export const UserDataContect = createContext();

function UserContext({ children }) {
  return (
    <UserDataContect.Provider >
      {children}
    </UserDataContect.Provider>
  );
}

export default UserContext;
