import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Root from "./routes/root";
import Destination from "./routes/destination";
import Technology from "./routes/technology";
import Crew from "./routes/crew";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./error-page";
const router = createBrowserRouter([
  {
    path: "/home",
    element: <Root />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/destination",
    element: <Destination />,
  }, {
    path: "/crew",
    element: <Crew />,
  },
  {
    path: "/technology",
    element: <Technology />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* <App /> */}
  </StrictMode>,
);
