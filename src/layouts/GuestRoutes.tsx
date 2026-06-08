import useAuth from "../hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";

const GuestRoutes = () => {
  const {
    state: { user },
  } = useAuth();

  if (user) return <Navigate to="/" />;

  return <Outlet />;
};

export default GuestRoutes;
