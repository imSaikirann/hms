import prisma from "../config/db.js";

export const createAppointment = async (req, res) => {
  try {

    const { doctorId, date } = req.body;

    const userId = req.user.id;

  

    // find patient linked to this user
    const patient = await prisma.patient.findUnique({
      where: { userId: userId }
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient profile not found"
      });
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId: patient.id,
        doctorId,
        date: new Date(date),
        status: "SCHEDULED"
      }
    });

    res.json({
      message: "Appointment booked",
      appointment
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        patient: true
      }
    });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};