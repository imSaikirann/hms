import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function AdminAdmissions(){

  const [beds,setBeds] = useState<any[]>([]);
  const [patients,setPatients] = useState<any[]>([]);
  const [selectedBed,setSelectedBed] = useState("");
  const [selectedPatient,setSelectedPatient] = useState("");

  const fetchBeds = async ()=>{
    const res = await api.get("/beds/available");
    setBeds(res.data);
  };

  const fetchPatients = async ()=>{
    const res = await api.get("/patients");
    setPatients(res.data);
  };

  useEffect(()=>{
    fetchBeds();
    fetchPatients();
  },[]);

  const admitPatient = async ()=>{

    await api.post("/admin/admit-patient",{
      patientId:selectedPatient,
      bedId:selectedBed
    });

    fetchBeds();
  };

  return(

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Patient Admission
      </h1>

      <div className="bg-white p-6 rounded shadow">

        <div className="grid grid-cols-2 gap-4">

          <select
            className="border p-2 rounded"
            onChange={(e)=>setSelectedPatient(e.target.value)}
          >
            <option>Select Patient</option>

            {patients.map((p)=>(
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}

          </select>

          <select
            className="border p-2 rounded"
            onChange={(e)=>setSelectedBed(e.target.value)}
          >

            <option>Select Bed</option>

            {beds.map((b)=>(
              <option key={b.id} value={b.id}>
                Ward {b.ward.name} - Bed {b.number}
              </option>
            ))}

          </select>

        </div>

        <button
          onClick={admitPatient}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Admit Patient
        </button>

      </div>

    </DashboardLayout>
  )
}