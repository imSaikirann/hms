import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function AdminDashboard(){

  const [stats,setStats] = useState({
    doctors:0,
    patients:0,
    appointments:0
  })

  useEffect(()=>{

    api.get("/admin/dashboard")
      .then(res=>{
        setStats(res.data)
      })

  },[])

  return(
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 shadow rounded">
          <p className="text-gray-500">Doctors</p>
          <h2 className="text-2xl font-bold">
            {stats.doctors}
          </h2>
        </div>

        <div className="bg-white p-6 shadow rounded">
          <p className="text-gray-500">Patients</p>
          <h2 className="text-2xl font-bold">
            {stats.patients}
          </h2>
        </div>

        <div className="bg-white p-6 shadow rounded">
          <p className="text-gray-500">Appointments</p>
          <h2 className="text-2xl font-bold">
            {stats.appointments}
          </h2>
        </div>

      </div>

    </DashboardLayout>
  )
}