import { Link } from 'react-router-dom';
import { Bot, CalendarCheck, FileText, ShieldCheck, Stethoscope } from 'lucide-react';

const features = [
  { icon: Bot, title: 'AI symptom guidance', text: 'Choose symptoms and get a doctor specialization prediction with confidence.' },
  { icon: Stethoscope, title: 'Doctor recommendations', text: 'Browse matching doctors by specialization, hospital, experience, city, and rating.' },
  { icon: FileText, title: 'Report summaries', text: 'Upload reports or paste text to convert medical language into patient-friendly bullets.' },
  { icon: CalendarCheck, title: 'Appointments', text: 'Book, view, and cancel appointments from a clean dashboard.' }
];

function Home() {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white">
        <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-white/15 px-3 py-2 text-sm font-semibold">
              <ShieldCheck size={17} />
              AI support for everyday healthcare decisions
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Smart Healthcare Assistant
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-blue-50">
              Check symptoms, find suitable doctors, simplify medical reports, and manage appointments from one responsive web app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn-secondary border-white bg-white text-blue-700 hover:bg-blue-50" to="/symptom-checker">
                Check Symptoms
              </Link>
              <Link className="btn-primary bg-slate-900 hover:bg-slate-800" to="/report-summary">
                Summarize Report
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur">
            <div className="rounded-lg bg-white p-5 text-slate-900">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-700">Today&apos;s care path</p>
                  <h2 className="text-2xl font-bold">From symptoms to appointment</h2>
                </div>
                <Stethoscope className="text-blue-600" size={34} />
              </div>
              <div className="space-y-3">
                {['Select symptoms', 'Predict specialization', 'Review matching doctors', 'Book appointment'].map((item, index) => (
                  <div className="flex items-center gap-3 rounded-md border border-slate-100 bg-slate-50 p-3" key={item}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="panel p-5" key={title}>
              <Icon className="mb-4 text-blue-600" size={28} />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
