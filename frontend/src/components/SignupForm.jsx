import React, { useState, useContext } from 'react'
import "./login.css"
import axios from "axios"
import { AuthContext } from '../context/AuthContext'
import {useNavigate} from "react-router-dom"

const LoginForm = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const {checkAuth} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleFormSubmit = async (e) => {
      e.preventDefault();

      const response = await axios.post(
        "http://localhost:3000/auth/user/signup",
        {
          username,
          email,
          password
        },
        {
          withCredentials: true,
        }
      )

      console.log(response.data);
      await checkAuth();
      navigate("/");
    }
    
  return (
    <div className='login-page'>
        <h1>Create your account</h1>
        <form className='login-form' onSubmit={handleFormSubmit}>
            <input type="text" placeholder='Enter username' value={username} onChange={(e) => setUsername(e.target.value)}/>
            <input type="email" placeholder='Enter email' value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="text" placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button>Login</button>
        </form>
    </div>
  )
}

export default LoginForm