import React, {createContext,useState,useEffect,useContext} from 'react';

const  AuthContext = createContext();

 export const useAuth = ()=>{
    return useContext(AuthContext);
}

export const AuthProvider = ({children})=>{
    const [currentUser,setCurrentUser]= useState(null);
    const [authLoading,setAuthLoading]= useState(true);

    useEffect(()=>{
        const userId = localStorage.getItem("userid");     
        
        if (userId) {                                       
            setCurrentUser(userId);
        }
        setAuthLoading(false);
    },[]);


    const value = {
        currentUser,setCurrentUser,authLoading
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}