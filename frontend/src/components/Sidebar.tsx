import { Link } from "react-router-dom";

export default function Sidebar(){

const role = localStorage.getItem("role");

return(

<div className="w-64 bg-gray-900 text-white h-screen p-6">

<h2 className="text-2xl mb-8">HMS</h2>

<nav className="flex flex-col gap-4">

{role==="ADMIN" &&(
<>
<Link to="/admin">Admin Dashboard</Link>
<Link to="/doctors">Doctors</Link>
<Link to="/wards">Wards</Link>
<Link to="/admissions">Patient Admissions</Link>
</>
)}

{role==="DOCTOR" &&(
<>
<Link to="/doctor">Doctor Dashboard</Link>
<Link to="/doc-appointments">My Appointments</Link>
<Link to="/scans">Scan Reports</Link>
</>
)}

{role==="PATIENT" &&(
<>
<Link to="/patient">My Dashboard</Link>
<Link to="/book-appointment">Book Appointment</Link>
</>
)}

<Link to="/ai">AI Assistant</Link>

</nav>

</div>

)

}