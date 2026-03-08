import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login";
import RegisterPatient from "./pages/RegisterPatient";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";

import AIChat from "./pages/AIChat";
import BookAppointment from "./pages/BookAppointment";

import AdminDoctors from "./pages/AdminDoctors";
import AdminWards from "./pages/AdminWards";
import AdminAdmissions from "./pages/AdminAdmissions";

import DoctorAppointments from "./pages/DoctorAppointments";
import PatientScans from "./pages/PatientScans";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/register" element={<RegisterPatient/>}/>
<Route path="/forgot-password" element={<ForgotPassword/>}/>
<Route path="/reset-password" element={<ResetPassword/>}/>

<Route path="/admin" element={<AdminDashboard/>}/>
<Route path="/doctor" element={<DoctorDashboard/>}/>
<Route path="/patient" element={<PatientDashboard/>}/>

<Route path="/ai" element={<AIChat/>}/>
<Route path="/book-appointment" element={<BookAppointment/>}/>

<Route path="/doctors" element={<AdminDoctors/>}/>
<Route path="/wards" element={<AdminWards/>}/>
<Route path="/admissions" element={<AdminAdmissions/>}/>

<Route path="/doc-appointments" element={<DoctorAppointments/>}/>
<Route path="/scans" element={<PatientScans/>}/>

</Routes>

</BrowserRouter>

)

}

export default App