import { createBrowserRouter } from "react-router-dom";
import Homepage from "../pages/Homepage";
import RootLayout from "../layouts/RootLayout";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import PrivateRoutes from "../layouts/PrivateRoutes";
import GuestRoutes from "../layouts/GuestRoutes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        element: <GuestRoutes />,
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "signup", element: <SignupPage /> },
        ],
      },
      {
        element: <PrivateRoutes />,
        children: [{ index: true, element: <Homepage /> }],
      },
    ],
  },
]);

export default router;
