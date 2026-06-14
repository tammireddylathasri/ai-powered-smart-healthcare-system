import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';
import api from '../services/api';
import Spinner from '../components/Spinner';
import DoctorCard from '../components/DoctorCard';

export const symptoms = [
  'fever',
  'headache',
  'chest pain',
  'cough',
  'shortness of breath',
  'vomiting',
  'nausea',
  'skin rash',
  'stomach pain',
  'dizziness',
  'joint pain',
  'back pain',
  'fatigue',
  'ear pain',
  'sore throat',
  'itching'
];

function SymptomChecker() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleSymptom = (symptom) => {
    setSelected((current) =>
      current.includes(symptom)
        ? current.filter((item) => item !== symptom)
        : [...current, symptom]
    );
  };

  const predict = async () => {
    if (selected.length === 0) {
      toast.error('Select at least one symptom');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/predict', { symptoms: selected });
      setResult(data);
      toast.success(`Recommended: ${data.specialization}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">Symptom Checker</h1>
        <p className="mt-2 text-slate-600">Select one or more symptoms to predict the most suitable doctor specialization.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="panel p-5">
          <h2 className="text-lg font-bold">Select symptoms</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {symptoms.map((symptom) => (
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm font-medium ${
                  selected.includes(symptom) ? 'border-blue-500 bg-blue-50 text-blue-800' : 'border-slate-200 bg-white text-slate-700'
                }`}
                key={symptom}
              >
                <input
                  checked={selected.includes(symptom)}
                  className="h-4 w-4 accent-blue-600"
                  onChange={() => toggleSymptom(symptom)}
                  type="checkbox"
                />
                {symptom}
              </label>
            ))}
          </div>
          <button className="btn-primary mt-5 w-full" disabled={loading} onClick={predict} type="button">
            {loading ? <Spinner label="Predicting" /> : <><Search size={16} /> Predict</>}
          </button>
        </div>

        <div className="space-y-5">
          {result && (
            <div className="panel p-5">
              <p className="text-sm font-semibold text-blue-700">Predicted specialization</p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                <h2 className="text-3xl font-bold">{result.specialization}</h2>
                <span className="rounded-md bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
                  Confidence {result.confidence}
                </span>
              </div>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {result?.doctors?.map((doctor) => (
              <DoctorCard
                doctor={doctor}
                key={doctor.doctor_id}
                onBook={() => navigate('/doctors', { state: { specialization: result.specialization } })}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SymptomChecker;
