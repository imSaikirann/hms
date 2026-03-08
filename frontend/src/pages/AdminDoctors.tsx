import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function AdminDoctors(){

  const [doctors,setDoctors] = useState<any[]>([])

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [specialty,setSpecialty] = useState("")

  const fetchDoctors = async ()=>{
    const res = await api.get("/admin/doctors")
    setDoctors(res.data)
  }

  useEffect(()=>{
    fetchDoctors()
  },[])

  const addDoctor = async ()=>{

    await api.post("/admin/doctors",{
      name,
      email,
      password,
      specialty
    })

    setName("")
    setEmail("")
    setPassword("")
    setSpecialty("")

    fetchDoctors()
  }

  return(
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Manage Doctors
      </h1>

      {/* Add Doctor */}

      <div className="bg-white shadow p-6 rounded mb-10">

        <h2 className="font-semibold mb-4">
          Add Doctor
        </h2>

        <div className="grid grid-cols-4 gap-4">

          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Specialty"
            value={specialty}
            onChange={(e)=>setSpecialty(e.target.value)}
          />

        </div>

        <button
          onClick={addDoctor}
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
        >
          Add Doctor
        </button>

      </div>


      {/* Doctor List */}

      <div className="bg-white shadow rounded p-6">

        <table className="w-full">

          <thead>
            <tr className="border-b text-left">
              <th>Name</th>
              <th>Email</th>
              <th>Specialty</th>
            </tr>
          </thead>

          <tbody>

            {doctors.map((doc)=>(
              <tr key={doc.id} className="border-b">

                <td>{doc.user.name}</td>
                <td>{doc.user.email}</td>
                <td>{doc.specialty}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  )
}