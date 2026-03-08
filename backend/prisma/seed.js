import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {

  const password = await bcrypt.hash("123456",10);

  // ======================
  // ADMIN
  // ======================

  await prisma.user.create({
    data:{
      name:"Admin",
      email:"admin@hospital.com",
      password,
      role:"ADMIN"
    }
  });

  console.log("Admin created");


  // ======================
  // DOCTORS
  // ======================

  const doctorsData = [
    {
      name:"Dr. Rahul Sharma",
      email:"rahul@hospital.com",
      specialty:"Cardiologist"
    },
    {
      name:"Dr. Priya Verma",
      email:"priya@hospital.com",
      specialty:"Dermatologist"
    },
    {
      name:"Dr. Arjun Patel",
      email:"arjun@hospital.com",
      specialty:"Orthopedic"
    },
    {
      name:"Dr. Kavya Reddy",
      email:"kavya@hospital.com",
      specialty:"ENT Specialist"
    }
  ];

  const createdDoctors = [];

  for(const d of doctorsData){

    const user = await prisma.user.create({
      data:{
        name:d.name,
        email:d.email,
        password,
        role:"DOCTOR"
      }
    });

    const doctor = await prisma.doctor.create({
      data:{
        userId:user.id,
        specialty:d.specialty
      }
    });

    createdDoctors.push(doctor);
  }

  console.log("Doctors seeded");


  // ======================
  // PATIENTS
  // ======================

  const patient1 = await prisma.patient.create({
    data:{
      name:"John Doe",
      age:35,
      gender:"Male",
      phone:"9999999999",
      user:{
        create:{
          name:"John Doe",
          email:"john@hospital.com",
          password,
          role:"PATIENT"
        }
      }
    }
  });

  const patient2 = await prisma.patient.create({
    data:{
      name:"Jane Smith",
      age:28,
      gender:"Female",
      phone:"8888888888",
      user:{
        create:{
          name:"Jane Smith",
          email:"jane@hospital.com",
          password,
          role:"PATIENT"
        }
      }
    }
  });

  console.log("Patients seeded");


  // ======================
  // APPOINTMENT
  // ======================

  await prisma.appointment.create({
    data:{
      patientId:patient1.id,
      doctorId:createdDoctors[0].id,
      date:new Date(),
      status:"SCHEDULED"
    }
  });

  console.log("Appointment created");

}

main()
  .catch(e=>{
    console.error(e);
    process.exit(1);
  })
  .finally(async ()=>{
    await prisma.$disconnect();
  });