import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function AdminWards(){

  const [wards,setWards] = useState<any[]>([])
  const [name,setName] = useState("")

  // fetch wards
  const fetchWards = async()=>{
    const res = await api.get("/wards")
    setWards(res.data)
  }

  // add ward
  const addWard = async()=>{

    await api.post("/wards",{
      name
    })

    setName("")
    fetchWards()
  }

  // ⭐ ADD BED FUNCTION HERE
  const addBed = async (wardId:number, number:number)=>{

    await api.post("/beds",{
      number,
      wardId,
      status:"VACANT"
    })

    fetchWards()
  }

  useEffect(()=>{
    fetchWards()
  },[])

  return(

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Manage Wards
      </h1>

      {/* Add Ward */}

      <div className="bg-white shadow p-6 rounded mb-10">

        <input
          className="border p-2 rounded"
          placeholder="Ward name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <button
          onClick={addWard}
          className="bg-blue-600 text-white px-4 py-2 ml-3 rounded"
        >
          Add Ward
        </button>

      </div>


      {/* Ward List */}

      <div className="grid grid-cols-2 gap-6">

        {wards.map((ward)=>(
          <div
            key={ward.id}
            className="bg-white shadow rounded p-6"
          >

            <h2 className="text-xl font-semibold mb-3">
              {ward.name}
            </h2>

            <p className="text-gray-500 mb-4">
              Beds: {ward.beds.length}
            </p>

            {/* Beds */}

            {ward.beds.map((bed:any)=>(
              <div
                key={bed.id}
                className="border p-2 mb-2 flex justify-between"
              >
                <span>Bed #{bed.number}</span>
                <span>{bed.status}</span>
              </div>
            ))}

            {/* Add Bed Button */}

            <button
              onClick={()=>addBed(ward.id, ward.beds.length + 1)}
              className="mt-3 bg-green-600 text-white px-3 py-1 rounded"
            >
              Add Bed
            </button>

          </div>
        ))}

      </div>

    </DashboardLayout>
  )
}