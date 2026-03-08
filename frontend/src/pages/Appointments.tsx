import { useEffect,useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function Appointments(){

  const [appointments,setAppointments] = useState<any[]>([]);

  useEffect(()=>{

    api.get("/appointments").then(res=>{
      setAppointments(res.data);
    });

  },[]);

  return(
    <DashboardLayout>

      <h1 className="text-2xl mb-4">Appointments</h1>

      {appointments.map((a)=>(
        <div key={a.id} className="bg-white p-4 shadow rounded mb-2">
          Patient: {a.patient?.name}
        </div>
      ))}

    </DashboardLayout>
  )
}