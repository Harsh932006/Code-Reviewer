import React from 'react'
import CodePanel from './components/CodePanel'
import {Routes, Route} from "react-router-dom"
import SignupForm from './components/SignupForm'
import LoginForm from './components/LoginForm'
import HomePage from './components/HomePage'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path='/signup' element={<SignupForm />}/>
      <Route path='/login' element={<LoginForm />}/>
    </Routes>
  )
}

export default App