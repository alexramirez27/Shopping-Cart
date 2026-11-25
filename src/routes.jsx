import { Navigate } from "react-router";
import App from "./App.jsx";
import HomePage from './components/HomePage/HomePage.jsx';
import ShopPage from './components/ShopPage/ShopPage.jsx';
import CartPage from './components/CartPage/CartPage.jsx';
import ErrorPage from "./components/ErrorPage.jsx";
import NotFoundPage from "./components/NotFoundPage.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      { path: "home", element: <HomePage /> },
      { path: "shop", element: <ShopPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export default routes;
