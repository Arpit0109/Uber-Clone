import React from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

function CaptainProtectedWraper({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const captainToken = localStorage.getItem("captainToken");
    if (!captainToken) {
      navigate("/login");
    }
  }, [navigate]);

  return <>{children}</>;
}

export default CaptainProtectedWraper;
