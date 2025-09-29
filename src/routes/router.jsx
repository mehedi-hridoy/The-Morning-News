import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import HomeLayouts from '../layouts/HomeLayouts';
import CategoryNews from '../pages/CategoryNews';
import About from '../pages/About';
import Career from '../pages/Career';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NewsDetails from '../pages/NewsDetails';
import PrivateRoute from './PrivateRoute';

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayouts></HomeLayouts>,
        children: [
            {
                path: "",
                element: <Navigate to={"/category/01"}></Navigate>

            },
            {
                path: "/category/:id",
                element: <CategoryNews></CategoryNews>,
                loader: ({params}) => fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`)
            },
            {
                path: "/career",
                element: <Career />
            },
            {
                path: "/about",
                element: <About />
            }
        ]
    },
    {
        path: "news/:id",
        element: <PrivateRoute>
            <NewsDetails></NewsDetails>
        </PrivateRoute>,
        loader:({params}) => fetch(`https://openapi.programming-hero.com/api/news/${params.id}`)
    },
    {
        path: "auth",
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: "/auth/login",
                element: <Login></Login>,

            },
             {
                path: "/auth/registration",
                element: <Register></Register>,
                
            }
        ]
    },
    {
        path: "*",
        element: <h1>Error</h1>,
    },
])
export default router;