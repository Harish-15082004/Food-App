import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
const LoginPopup = ({setShowLogin}) => {
    const [currentState, setCurrentState] =  useState("Sign up")

  return (
    <div className='login-popup'>
        <form action="" className="login-popup-container">
            <div className="login-popup-title">
                <h2>{currentState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="login-popup-input">
                {currentState==="Login"?<></>:<input type="text" name="" id="" placeholder='Your Name' required/>}
                <input type="text" name="" id="" placeholder='Your Email' required/>
                <input type="password" name="" id="" placeholder='Password' required/>
            </div>
            <button>{currentState==="Sign Up"?"Create account":"Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required/>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione, facere!</p>
            </div>
            {currentState==="Login"
            ?<p>Create a new Account? <span onClick={()=>setCurrentState("Sign Up")}>Click here</span></p>:
            <p>Already had an Account? <span onClick={()=>setCurrentState("Login")}>Login here</span></p>}
            
            
        </form>
    </div>
  )
}

export default LoginPopup