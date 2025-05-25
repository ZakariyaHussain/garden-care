import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './Layouts/MainLayout.jsx';
import Home from './Components/Pages/Home.jsx';
import AllPlants from './Components/Pages/AllPlants.jsx';
import Login from './Components/Login.jsx';
import Register from './Components/Register.jsx';
import Error from './Components/Error.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';
import AddPlant from './Components/Pages/AddPlant.jsx';
import MyPlants from './Components/Pages/MyPlants.jsx';
import PlantDetails from './Components/Pages/PlantDetails.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        loader: () => fetch('http://localhost:3000/addplant'),
        Component: Home
      },
      {
        path: "allplants",
        loader: () => fetch('http://localhost:3000/addplant'),
        Component: AllPlants
      },
      {
        path: "addplant",
        element: <PrivateRoute><AddPlant></AddPlant></PrivateRoute>
      },
      {
        path: "myplants",
        loader: () => fetch('http://localhost:3000/addplant'),
        element: <PrivateRoute><MyPlants></MyPlants></PrivateRoute>
      },
      {
        path: "plantdetails",
        loader: () => fetch('http://localhost:3000/addplant'),
        element: <PrivateRoute><PlantDetails></PlantDetails></PrivateRoute>
      },
      {
        path: "login",
        Component: Login
      },
      {
        path: "register",
        Component: Register
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
