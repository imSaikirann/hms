import { useState } from "react";
import api from "../services/api";

export default function ForgotPassword(){

const [email,setEmail]=useState("");

const sendReset=async()=>{

await api.post("/auth/forgot-password",{email});

alert("Reset link sent");

}

return(

<div className="flex justify-center items-center h-screen">

<div className="bg-white p-6 shadow rounded w-80">

<h2 className="text-xl mb-4">Forgot Password</h2>

<input
className="border p-2 w-full mb-4"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<button
onClick={sendReset}
className="bg-blue-600 text-white w-full p-2"
>
Send Reset Link
</button>

</div>

</div>

)
}