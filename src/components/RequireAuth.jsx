import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireAuth({ children }) {
  const { token } = useAuth();
  const location = useLocation();

  if (!token) {
    // נשמור את הנתיב הנוכחי כדי להחזיר אחרי התחברות
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }
  return children;
}
