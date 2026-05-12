import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import job from  "../assets/download.jpeg";


function Login(){
    const navigate=useNavigate()
    const[data,setData]=useState({
        username:"",
        password:""
    });
  
    
    
    const handleChange=(e)=>{
        setData({...data,[e.target.name]:e.target.value});
    };

    const handleLogin=()=>{
        axios.post("http://127.0.0.1:8000/api/login/",data)
        .then(res=>{
            localStorage.setItem("token",res.data.access);
            alert("Login succesful");
            navigate("/")
        })
        .catch(err=>alert("Invalid credentials"));
    };
    return(
        
            <div className="container">
                <img src={job} alt="job" />
                <h1 className="title">J@B P@RT^L</h1>
                <p className="subtitle"> $Find Your Dream Job Easily&</p>
                <input name="username" onChange={handleChange} placeholder="Username"/>
                <input name="password" type="password" onChange={handleChange} placeholder="Password"/>
                <button onClick={handleLogin}>Login</button>
                <p className="center">Donot have an account?</p>
                <p>please register first</p>
                <button onClick={()=>{localStorage.removeItem("token");navigate("/")}}>Logout</button>
                <button onClick={()=>navigate("/register")}>Register</button>
                
            </div> 
      
    )
}
export default Login;