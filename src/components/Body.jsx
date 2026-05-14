import Login from "./Login";
import Browse from "./Browse";
import ErrorPage from "./ErrorPage";

import {
  createHashRouter,
  RouterProvider,
} from "react-router-dom";

const appRouter = createHashRouter([
  {
    path: "/",
    element: <Login />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/browse",
    element: <Browse />,
    errorElement: <ErrorPage />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;