import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Signin.css';


const Signin=()=>{
    const [formdata,setformdata]=useState({
       
        email:"",
        password:""
    });
    const navigate=useNavigate();

    const handleChange=(e)=>{
        setformdata({...formdata,[e.target.name]:e.target.value});
    };

    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:5300/api/auth/login",formdata);

            localStorage.setItem("token",res.data.token);
            localStorage.setItem("user",JSON.stringify(res.data.user));
            alert("login successfull");
            navigate("/");
        }
        catch(error){
            alert(error.response.data.message);
        }
    }
    return(
        <form  onSubmit={handleSubmit}>
            <h2>signin</h2>
            
            <input
            type="email"
            name="email"
            placeholder="email"
            onChange={handleChange}
            required />
            
            <input
            type="password"
            name="password"
            placeholder="password"
            onChange={handleChange}
            required />
            <button type="submit">signin</button>
        </form>
    )
}
export default Signin;