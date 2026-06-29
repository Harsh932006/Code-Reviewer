import React, { createContext, useState, useEffect } from 'react'
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    const [user, setUser] = useState("");

    useEffect(() => {
        checkAuth()
    }, []);

    const checkAuth = async () => {
        try{
            const response = await axios.get(
                "http://localhost:3000/auth/user/get-user",
                {
                    withCredentials: true,
                }
            )

            setUser(response.data.user)
        }catch(err){
            setUser(null);
        }
    }


  return (
    <AuthContext.Provider value={{
        user,
        setUser,
        checkAuth
    }}>
        {children}
    </AuthContext.Provider>
  )
}