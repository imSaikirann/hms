import prisma from "../config/db.js";

export const getDoctors = async (req, res) => {
  try {

    const doctors = await prisma.doctor.findMany({
      include:{
        user:true
      }
    });

    res.json(doctors);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const updateAppointmentStatus = async (req,res)=>{
  try{

    const {id} = req.params;
    const {status} = req.body;

    const appointment = await prisma.appointment.update({
      where:{ id },
      data:{ status }
    });

    res.json(appointment);

  }catch(err){
    res.status(500).json({error:err.message});
  }
};

export const getDoctorAppointments = async (req,res)=>{
  try{

    const userId = req.user.id;

    // find doctor
    const doctor = await prisma.doctor.findUnique({
      where:{ userId }
    });

    if(!doctor){
      return res.status(404).json({error:"Doctor not found"});
    }

    const appointments = await prisma.appointment.findMany({
      where:{
        doctorId:doctor.id
      },
      include:{
        patient:true
      },
      orderBy:{
        date:"desc"
      }
    });

    res.json(appointments);

  }catch(err){
    res.status(500).json({error:err.message});
  }
};