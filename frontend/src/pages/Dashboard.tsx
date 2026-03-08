import DashboardLayout from "../layout/DashboardLayout";

export default function Dashboard() {

  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white shadow p-6 rounded">
          Total Patients
        </div>

        <div className="bg-white shadow p-6 rounded">
          Appointments
        </div>

        <div className="bg-white shadow p-6 rounded">
          AI Queries
        </div>

      </div>

    </DashboardLayout>
  );
}