import React from 'react'
import {Link, useNavigate} from "react-router-dom"
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import axios from "axios"

const Navbar = () => {

  const {user, setUser} = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try{
      await axios.get(
        "http://localhost:3000/auth/user/logout",
        {
          withCredentials: true,
        }
      )
      setUser(null);
      navigate("/")
    }catch(err){
      console.log(err);
    }
  }

  return (
    <div className='navbar'>
        <h1>Code Reviewer</h1>
        <div className="nav-btns">
          {
            user? (
              <>
              <span><button className='nav-link' onClick={handleLogout}>Logout</button></span>
              </>
            ) : (
              <>
              <span><Link to="/signup" className='nav-link'>Signup</Link></span>
              <span><Link to="/login" className='nav-link'>Login</Link></span>
              </>
            )
          }
            
        </div>
    </div>
  )
}

export default Navbar