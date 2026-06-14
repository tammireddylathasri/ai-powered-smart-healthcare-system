import { useState } from 'react';
import toast from 'react-hot-toast';
import { FileUp, Wand2 } from 'lucide-react';
import api from '../services/api';
import Spinner from '../components/Spinner';

function ReportSummary() {
  const [reportText, setReportText] = useState('');
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setSummary('');

    try {
      const formData = new FormData();
      if (file) formData.append('report', file);
      if (reportText.trim()) formData.append('reportText', reportText);

      const { data } = await api.post('/upload-report', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSummary(data.summary);
      toast.success('Summary generated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not summarize report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">AI Report Summary</h1>
        <p className="mt-2 text-slate-600">Upload a PDF/text file or paste report text for a simplified medical summary.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form className="panel p-5" onSubmit={submit}>
          <label className="mb-2 block text-sm font-semibold">Medical report text</label>
          <textarea
            className="field min-h-52"
            placeholder="Type 2 Diabetes. Metformin 500mg twice daily. Avoid sugar. Regular exercise."
            value={reportText}
            onChange={(e) => setReportText(e.target.value)}
          />
          <label className="mt-4 flex cursor-pointer items-center justify-center gap-3 rounded-md border border-dashed border-blue-300 bg-blue-50 p-5 text-sm font-semibold text-blue-700">
            <FileUp size={18} />
            {file ? file.name : 'Upload PDF or text file'}
            <input
              accept=".pdf,.txt,text/plain,application/pdf"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              type="file"
            />
          </label>
          <button className="btn-primary mt-5 w-full" disabled={loading} type="submit">
            {loading ? <Spinner label="Generating" /> : <><Wand2 size={16} /> Generate Summary</>}
          </button>
        </form>

        <div className="panel min-h-80 p-5">
          <h2 className="mb-4 text-lg font-bold">Summary</h2>
          {summary ? (
            <div className="whitespace-pre-wrap rounded-md bg-slate-50 p-4 text-sm leading-7 text-slate-700">{summary}</div>
          ) : (
            <p className="text-sm text-slate-500">Generated summary will appear here.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ReportSummary;
