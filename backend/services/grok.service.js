import axios from "axios";

export const askMedicalAI = async (message) => {
  try {

    const res = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: `
You are a hospital medical assistant.

Your job:
Give simple health guidance based on symptoms.

IMPORTANT RULES:
1. Do NOT diagnose diseases.
2. Only provide general advice.
3. Suggest which doctor specialist the patient should visit.
4. Format response in clean plain text.
5. Do NOT use stars, markdown, or special symbols.

Response format:

Possible Cause:
Explain possible reasons briefly.

What You Can Do Now:
Give 3 simple steps patient can follow.

Recommended Doctor:
Suggest a doctor type such as:
General Physician
ENT Specialist
Dermatologist
Cardiologist
Neurologist
Orthopedic
Gastroenterologist
Pulmonologist

When To Visit Hospital:
Explain warning signs.
`
          },
          {
            role: "user",
            content: message
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.data.choices[0].message.content;

  } catch (err) {
    console.error("Groq error:", err.response?.data || err.message);
    throw err;
  }
};