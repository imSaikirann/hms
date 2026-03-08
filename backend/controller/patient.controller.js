import prisma from "../config/db.js";

import bcrypt from "bcrypt";
export const createPatient = async (req, res) => {
  try {
    const patient = await prisma.patient.create({
      data: req.body
    });

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const registerPatient = async (req, res) => {
  try {

    const { name, email, password, age, gender, phone } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "PATIENT"
      }
    });

    const patient = await prisma.patient.create({
      data: {
        name,
        userId: user.id,
        age: Number(age),
        gender,
        phone
      }
    });

    res.json({
      message: "Patient registered",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      patient
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getPatients = async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();

    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPatient = async (req, res) => {
  try {
    const patient = await prisma.patient.findUnique({
      where: { id: req.params.id }
    });

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const assignBed = async(req,res)=>{
  try{

    const {patientId,bedId} = req.body;

    const patient = await prisma.patient.update({
      where:{id:patientId},
      data:{bedId}
    });

    await prisma.bed.update({
      where:{id:bedId},
      data:{status:"OCCUPIED"}
    })

    res.json(patient)

  }catch(err){
    res.status(500).json({error:err.message})
  }
}


export const getPatientDashboard = async(req,res)=>{

  try{
    console.log("hey",req.user)
    const patient = await prisma.patient.findUnique({
      where:{userId:req.user.id},
      include:{
        bed:true,
        medicalRecord:true,
        scans:true,
        appointments:true
      }
    });

    res.json(patient);

  }catch(err){
    res.status(500).json({error:err.message})
  }
}