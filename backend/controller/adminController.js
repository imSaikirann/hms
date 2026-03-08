import prisma from "../config/db.js";
import bcrypt from "bcrypt";



export const admitPatient = async (req, res) => {
  try {
    const { patientId, bedId } = req.body;

    await prisma.patient.update({
      where: { id: patientId },
      data: { bedId }
    });

    await prisma.bed.update({
      where: { id: bedId },
      data: { status: "OCCUPIED" }
    });

    res.json({ message: "Patient admitted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getAvailableBeds = async (req, res) => {
  try {
    const beds = await prisma.bed.findMany({
      where: {
        status: "VACANT"
      },
      include: {
        ward: true
      }
    });

    res.json(beds);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAdminDashboard = async (req, res) => {
  try {


    const [
      doctorsCount,
      patientsCount,
      appointmentsCount
    ] = await Promise.all([

      prisma.doctor.count(),

      prisma.patient.count(),

      prisma.appointment.count()

    ]);

    res.json({
      doctors: doctorsCount,
      patients: patientsCount,
      appointments: appointmentsCount
    });

  } catch (err) {

    res.status(500).json({ error: err.message });

  }
};




export const addDoctor = async (req, res) => {
  try {

    const { name, email, password, specialty } = req.body;

    // check existing user
    const existing = await prisma.user.findUnique({
      where: { email }
    });

    if (existing) {
      return res.status(400).json({
        error: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "DOCTOR"
      }
    });

    // create doctor profile
    const doctor = await prisma.doctor.create({
      data: {
        userId: user.id,
        specialty
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    res.json(doctor);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




export const getDoctors = async (req, res) => {
  try {

    const doctors = await prisma.doctor.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.json(doctors);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

