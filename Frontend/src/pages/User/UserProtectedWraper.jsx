import React, { useEffect } from "react";
import { useNavigate } from "react-router";

export default function UserProtectedWrapper({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return <>{children}</>;
}
