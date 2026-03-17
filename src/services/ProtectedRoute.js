import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return navigate("/login");
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return navigate("/");
  }

  return children;
};

export default ProtectedRoute;
