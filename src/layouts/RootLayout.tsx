import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

const RootLayout = () => {
  return (
    <div>
      <NavBar />
      <div className="pages">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
