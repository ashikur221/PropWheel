import { useAuth } from "@/hooks/useAuth";
import { getItem } from "@/lib/LocalStorage";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ allowedRoles, children }) => {
  // const { user, token } = useAuth();

  // // Derive role safely
  // const role = user?.isAdmin
  //   ? "admin"
  //   : user?.isSeller
  //     ? "seller"
  //     : user?.isBuyer
  //       ? "buyer"
  //       : null;

  const token = getItem("token");
  const role = getItem("userRole");

  // Show loading or block if role is still being determined
  if (!token || !role) return <Navigate to="/signin" replace />;

  // console.log('Role right now',role)

  // Allow access
  if (allowedRoles.includes(role)) {
    return <>{children}</>;
  } else {
    return <Navigate to="/signin" replace />;
  }
};

export default ProtectedRoutes;
