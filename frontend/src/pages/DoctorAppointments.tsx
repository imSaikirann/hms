import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function DoctorAppointments(){

  const [appointments,setAppointments] = useState<any[]>([]);

  const fetchAppointments = async ()=>{
    const res = await api.get("/doctors/appointments");
    setAppointments(res.data);
  };

  useEffect(()=>{
    fetchAppointments();
  },[]);


  const updateStatus = async (id:string,status:string)=>{

  await api.put(`/doctors/appointments/${id}`,{
    status
  });

  fetchAppointments();
}
  return(

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        My Appointments
      </h1>

      <div className="bg-white shadow rounded p-6">

        <table className="w-full">

          <thead>
            <tr className="border-b text-left">
              <th>Patient</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {appointments.map((a)=>(
              <tr key={a.id} className="border-b">

                <td>{a.patient.name}</td>

                <td>
                  {new Date(a.date).toLocaleDateString()}
                </td>

              <td>

  <select
    value={a.status}
    onChange={(e)=>updateStatus(a.id,e.target.value)}
    className="border rounded p-1"
  >

    <option value="Scheduled">Scheduled</option>
    <option value="Completed">Completed</option>
    <option value="Cancelled">Cancelled</option>

  </select>

</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}