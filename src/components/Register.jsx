import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const [data, setData] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleRegister = () => {
        axios.post("http://127.0.0.1:8000/api/register/", data)
        .then(res => {
            alert("Registered successfully");
            localStorage.setItem("isRegistered", "true");
            navigate("/login");
        })
        .catch(err => {
            alert("Error");
        });
    };

    return (
        <div>
            <h2>Register</h2>
            <input name="username" onChange={handleChange} placeholder="Username" />
            <input name="password" type="password" onChange={handleChange} placeholder="Password" />
            <button onClick={handleRegister}>Signup</button>
        </div>
    );
}

export default Register;