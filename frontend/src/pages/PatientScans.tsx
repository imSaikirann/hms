import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function PatientScans(){

  const [patients,setPatients] = useState<any[]>([])
  const [scans,setScans] = useState<any[]>([])

  const [patientId,setPatientId] = useState("")
  const [title,setTitle] = useState("")
  const [fileUrl,setFileUrl] = useState("")

  const fetchPatients = async ()=>{
    const res = await api.get("/patients")
    setPatients(res.data)
  }

  const fetchScans = async (id:string)=>{
    const res = await api.get(`/scans/${id}`)
    setScans(res.data)
  }

  useEffect(()=>{
    fetchPatients()
  },[])

  const uploadScan = async ()=>{

    if(!patientId || !title || !fileUrl){
      alert("Fill all fields")
      return
    }

    await api.post("/scans",{
      patientId,
      title,
      fileUrl
    })

    setTitle("")
    setFileUrl("")

    fetchScans(patientId)
  }

  return(

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Patient Scan Reports
      </h1>

      {/* Upload Section */}

      <div className="bg-white shadow rounded p-6 mb-8">

        <div className="flex flex-col gap-4">

          <select
            className="border p-2 rounded"
            value={patientId}
            onChange={(e)=>{
              setPatientId(e.target.value)
              fetchScans(e.target.value)
            }}
          >

            <option value="">Select Patient</option>

            {patients.map((p)=>(
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}

          </select>


          <input
            type="text"
            placeholder="Scan Title"
            className="border p-2 rounded"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="File URL"
            className="border p-2 rounded"
            value={fileUrl}
            onChange={(e)=>setFileUrl(e.target.value)}
          />

          <button
            onClick={uploadScan}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Upload Scan
          </button>

        </div>

      </div>


      {/* Scan List */}

      <div className="bg-white shadow rounded p-6">

        <h2 className="text-xl font-semibold mb-4">
          Uploaded Scans
        </h2>

        {scans.length === 0 &&(
          <p className="text-gray-500">No scans uploaded</p>
        )}

        {scans.map((scan)=>(
          <div
            key={scan.id}
            className="border-b py-3 flex justify-between"
          >

            <div>
              <p className="font-semibold">
                {scan.title}
              </p>

              <p className="text-gray-400 text-sm">
                {new Date(scan.createdAt).toLocaleDateString()}
              </p>
            </div>

            <a
              href={scan.fileUrl}
              target="_blank"
              className="text-blue-600"
            >
              View
            </a>

          </div>
        ))}

      </div>

    </DashboardLayout>

  )
}