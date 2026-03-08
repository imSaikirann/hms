import DashboardLayout from "../layout/DashboardLayout";

export default function DoctorDashboard(){

  return(
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">Doctor Dashboard</h1>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white p-6 shadow rounded">
          My Appointments
        </div>

       

      </div>

    </DashboardLayout>
  )
}