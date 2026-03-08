import { askMedicalAI } from "../services/grok.service.js";

export const medicalChat = async (req, res) => {
  try {

    const { message } = req.body;

    const reply = await askMedicalAI(message);

    res.json({ reply });

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error.message });
  }
};