import React, { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";



const ProtectedRoutes = ({ allowedRoles, children }) => {
  const [currentUser, setCurrentUser] = useState({
    role: "seller",
  });

  if (allowedRoles.includes(currentUser.role)) {
    return <div>{children}</div>;
  } else {
    return <Navigate to="/" replace />;
  }
};

export default ProtectedRoutes;
