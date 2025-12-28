import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";



const Signup=()=>{
    const [formdata,setformdata]=useState({
        name:"",
        email:"",
        phone:"",
        password:""
    });
    const navigate=useNavigate();

    const handleChange=(e)=>{
        setformdata({...formdata,[e.target.name]:e.target.value});
    };

    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:5300/api/auth/signup",formdata);
            alert(res.data.message);
            navigate("/Signin");
        }
        catch(error){
            alert(error.response.data.message);
        }
    }
    return(
        <form  onSubmit={handleSubmit}>
            <h2>signup</h2>
            <input
            type="text"
            name="name"
            placeholder="name"
            onChange={handleChange}
            required />
            <input
            type="email"
            name="email"
            placeholder="email"
            onChange={handleChange}
            required />
            <input
            type="text"
            name="phone"
            placeholder="phone"
            onChange={handleChange}
            required />
            <input
            type="password"
            name="password"
            placeholder="password"
            onChange={handleChange}
            required />
            <button type="submit">signup</button>
        </form>
    )
}
export default Signup;