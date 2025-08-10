import React, { createContext } from "react";

export const UserDataContect = createContext();

function UserContext({ children }) {
  return (
    <div>
      <UserDataContect.Provider>
        {children}
      </UserDataContect.Provider>
    </div>
  );
}

export default UserContext;
