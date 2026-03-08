import { useState } from "react";
import api from "../services/api";

export default function ResetPassword(){

const [password,setPassword]=useState("");

const reset=async()=>{

await api.post("/auth/reset-password",{password});

alert("Password updated");

}

return(

<div className="flex justify-center items-center h-screen">

<div className="bg-white p-6 shadow rounded w-80">

<h2 className="text-xl mb-4">Reset Password</h2>

<input
type="password"
className="border p-2 w-full mb-4"
placeholder="New password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={reset}
className="bg-green-600 text-white w-full p-2"
>
Update Password
</button>

</div>

</div>

)
}