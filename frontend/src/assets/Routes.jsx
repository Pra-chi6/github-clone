import React, {useEffect} from 'react';
import { useAuth } from '../authContext';
import {Navigate, useNavigate, useRoutes} from 'react-router-dom';

import Dashboard from "../components/dashboard/Dashboard";
import Profile from "../components/user/Profile";
import Login from '../components/auth/Login';
import Signup from '../components/auth/Signup';



const ProjectRoutes = () => {

    const {currentUser} = useAuth();
    const navigate = useNavigate();
    
    useEffect(()=>{
        const userIdFromStorage = localStorage.getItem("userId");

       
        if(currentUser && window.location.pathname==="/auth")
        {
            navigate("/");
        }

    },[currentUser, navigate]);

    let element = useRoutes([
        {
            path:"/",
            element: currentUser?<Dashboard/>:<Navigate to="/auth"/>
        },
        {
             path:"/auth",
             element:<Login/>
        },
         {
             path:"/signup",
             element:<Signup/>
        },
         {
             path:"/profile",
             element:<Profile/>
        },
    ]);

    return element;

}

export default ProjectRoutes;