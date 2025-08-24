import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import UserSignup from "./pages/User/UserSignup";
import UserLogin from "./pages/User/UserLogin";
import CaptainSignup from "./pages/Captain/CaptainSignup";
import CaptainLogin from "./pages/Captain/CaptainLogin";
import Home2 from "./pages/User/Home2";
import UserProtectedWraper from "./pages/User/UserProtectedWraper";
import CaptainHome from "./pages/Captain/CaptainHome.jsx";
import CaptainProtectedWraper from "./pages/Captain/CaptainProtectedWraper";
import Riding from "./pages/User/Riding.jsx";
import CaptainRiding from "./pages/Captain/CaptainRiding.jsx";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<UserSignup />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/captain-riding" element={<CaptainRiding />} />
        <Route path="/riding" element={<Riding />} />
        <Route path="/Captain-register" element={<CaptainSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route
          path="/home"
          element={
            <UserProtectedWraper>
              <Home2 />
            </UserProtectedWraper>
          }
        />
        <Route
          path="/cap-home"
          element={
            <CaptainProtectedWraper>
              <CaptainHome />
            </CaptainProtectedWraper>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
