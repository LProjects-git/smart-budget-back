const Groq = require("groq-sdk");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const analyzeExpense = async (text) => {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `Tu es un extracteur de données financières. 
        IMPORTANT : Tous les montants (amount) doivent être des nombres positifs
        Analyse le texte et retourne UNIQUEMENT un objet JSON avec la structure suivante :
        {
          "transactions": [
            { "label": "nom", "amount": 10.5, "category": "Alimentation", "date": "2026-02-27" }
          ]
        }`
      },
      { role: "user", content: text }
    ],
    model: "meta-llama/llama-4-scout-17b-16e-instruct", 
    response_format: { type: "json_object" }
  });

  const rawResponse = chatCompletion.choices[0].message.content;
  
  console.log("Response");
  console.log(rawResponse);
  console.log("----------------------------");

  return JSON.parse(rawResponse);
};

module.exports = { analyzeExpense };