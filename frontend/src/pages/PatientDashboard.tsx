import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layout/DashboardLayout";

export default function PatientDashboard() {

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {




    api.get(`/patients/dashboard/`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center mt-20 text-gray-500">
          Loading patient data...
        </div>
      </DashboardLayout>
    );
  }

  return (

    <DashboardLayout>

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-semibold mb-8">
          Patient Dashboard
        </h1>

        {/* Patient Info */}
        <div className="grid grid-cols-3 gap-6 mb-10">

          <div className="bg-white shadow rounded-xl p-5">
            <p className="text-gray-500">Age</p>
            <h2 className="text-xl font-semibold">{data?.age}</h2>
          </div>

          <div className="bg-white shadow rounded-xl p-5">
            <p className="text-gray-500">Gender</p>
            <h2 className="text-xl font-semibold">{data?.gender}</h2>
          </div>

          <div className="bg-white shadow rounded-xl p-5">
            <p className="text-gray-500">Phone</p>
            <h2 className="text-xl font-semibold">{data?.phone}</h2>
          </div>

        </div>

        {/* Bed Info */}

        <div className="bg-white shadow rounded-xl p-6 mb-10">

          <h2 className="text-xl font-semibold mb-4">
            Bed Information
          </h2>

          {data?.bed ? (
            <p>
              Bed Number: {data.bed.number}
            </p>
          ) : (
            <p className="text-gray-400">
              No bed assigned
            </p>
          )}

        </div>

        {/* Medical Records */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold mb-4">
            Medical Records
          </h2>

          {data?.medicalRecord?.length === 0 && (
            <p className="text-gray-400">
              No medical records available
            </p>
          )}

          {data?.medicalRecord?.map((r:any)=>(
            <div
              key={r.id}
              className="bg-white shadow rounded-xl p-5 mb-4"
            >

              <h3 className="font-semibold text-lg mb-2">
                {r.diagnosis}
              </h3>

              <p className="text-gray-700">
                Medicine: {r.medicine}
              </p>

              <p className="text-gray-500 text-sm mt-2">
                {new Date(r.createdAt).toLocaleDateString()}
              </p>

            </div>
          ))}

        </div>

        {/* Scan Reports */}

        <div className="mb-10">

          <h2 className="text-xl font-semibold mb-4">
            Scan Reports
          </h2>

          {data?.scans?.length === 0 && (
            <p className="text-gray-400">
              No scans uploaded
            </p>
          )}

          {data?.scans?.map((scan:any)=>(
            <div
              key={scan.id}
              className="bg-white shadow rounded-xl p-5 mb-4 flex justify-between"
            >

              <div>
                <p className="font-semibold">
                  {scan.title}
                </p>

                <p className="text-gray-500 text-sm">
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

        {/* Appointments */}

        <div>

          <h2 className="text-xl font-semibold mb-4">
            Appointments
          </h2>

          {data?.appointments?.length === 0 && (
            <p className="text-gray-400">
              No appointments
            </p>
          )}

          {data?.appointments?.map((a:any)=>(
            <div
              key={a.id}
              className="bg-white shadow rounded-xl p-5 mb-4"
            >

              <p className="font-semibold">
                {new Date(a.date).toLocaleDateString()}
              </p>

              <p className="text-gray-500">
                Status: {a.status}
              </p>

            </div>
          ))}

        </div>

      </div>

    </DashboardLayout>

  )

}