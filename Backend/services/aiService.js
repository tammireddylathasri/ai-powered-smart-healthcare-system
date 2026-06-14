const OpenAI = require('openai');

const promptForReport = (report) => `You are a medical assistant.
Simplify the following medical report into easy-to-understand language.

Report:

${report}

Provide:

1. Disease
2. Medicines
3. Lifestyle suggestions
4. Simple explanation

Use bullet points.`;

async function summarizeReport(report) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === 'your_openai_api_key') {
    return [
      '- Disease: AI summary unavailable because no API key is configured.',
      '- Medicines: Please review the uploaded report with a qualified doctor.',
      '- Lifestyle suggestions: Follow the clinician instructions in the report.',
      '- Simple explanation: The report text was received, but neither GEMINI_API_KEY nor OPENAI_API_KEY is configured in the environment variables.'
    ].join('\n');
  }

  let client;
  let model;

  if (process.env.GEMINI_API_KEY) {
    client = new OpenAI({
      apiKey: process.env.GEMINI_API_KEY,
      baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/'
    });
    model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  } else {
    client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
    model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  }

  const response = await client.chat.completions.create({
    model: model,
    temperature: 0.3,
    messages: [
      { role: 'system', content: 'You simplify medical text for patients. Do not diagnose beyond the report.' },
      { role: 'user', content: promptForReport(report) }
    ]
  });

  return response.choices[0]?.message?.content?.trim() || 'Could not generate summary.';
}

module.exports = { summarizeReport };
