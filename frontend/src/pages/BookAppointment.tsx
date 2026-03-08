import { useEffect,useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function BookAppointment(){

const [doctors,setDoctors]=useState<any[]>([]);
const [doctorId,setDoctorId]=useState("");
const [date,setDate]=useState("");

useEffect(()=>{

api.get("/doctors")
.then(res=>setDoctors(res.data));

},[])

const book = async()=>{

const patientId = localStorage.getItem("patientId");

await api.post("/appointments",{
  patientId,
  doctorId,
  date
});

alert("Appointment booked");

};

return(

<DashboardLayout>

<div className="max-w-xl mx-auto bg-white p-8 shadow rounded-xl">

<h1 className="text-2xl font-semibold mb-6">
Book Appointment
</h1>

<label className="block mb-2">Select Doctor</label>

<select
className="border p-2 w-full mb-4"
onChange={(e)=>setDoctorId(e.target.value)}
>

<option>Select doctor</option>

{doctors.map((d:any)=>(
<option key={d.id} value={d.id}>
{d.user.name} - {d.specialty}
</option>
))}

</select>

<label className="block mb-2">Select Date</label>

<input
type="date"
className="border p-2 w-full mb-6"
onChange={(e)=>setDate(e.target.value)}
/>

<button
onClick={book}
className="bg-blue-600 text-white px-6 py-2 rounded"
>
Book Appointment
</button>

</div>

</DashboardLayout>

)

}