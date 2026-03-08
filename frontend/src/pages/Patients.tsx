import { useEffect,useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function Patients(){

  const [patients,setPatients] = useState<any[]>([]);

  useEffect(()=>{

    api.get("/patients").then(res=>{
      setPatients(res.data);
    });

  },[]);

  return(
    <DashboardLayout>

      <h1 className="text-2xl mb-4">Patients</h1>

      {patients.map((p)=>(
        <div key={p.id} className="bg-white p-4 shadow rounded mb-2">
          {p.name} - Age {p.age}
        </div>
      ))}

    </DashboardLayout>
  )
}