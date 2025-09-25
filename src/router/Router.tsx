import { createBrowserRouter } from "react-router-dom";
import { GuestLayout, Layout } from "../layout/Layout";
import HomeComp from "../pages/home/HomeComp";
import AboutHero from "../pages/about/AboutHero";



export const router = createBrowserRouter([
  {
    path: '/',
    element: <GuestLayout />,
    children: [
      {
        path: '/',
        element: <HomeComp />,
      },
    ],
  },

  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/about-us',
        element: <AboutHero />,
      },
    ],
  },
]);
