const pdfParse = require('pdf-parse');
const { summarizeReport } = require('../services/aiService');

async function extractText(req) {
  if (req.file) {
    if (req.file.mimetype === 'application/pdf') {
      const parsed = await pdfParse(req.file.buffer);
      return parsed.text;
    }
    return req.file.buffer.toString('utf8');
  }

  return req.body.reportText || req.body.report || '';
}

async function uploadReport(req, res, next) {
  try {
    const reportText = (await extractText(req)).trim();
    if (reportText.length < 10) {
      return res.status(400).json({ success: false, message: 'Please upload a PDF/text file or enter report text' });
    }

    const summary = await summarizeReport(reportText);
    return res.json({ success: true, summary });
  } catch (error) {
    return next(error);
  }
}

module.exports = { uploadReport };
