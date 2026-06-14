import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CalendarX } from 'lucide-react';
import api from '../services/api';
import { getUser } from '../services/auth';
import Spinner from '../components/Spinner';

function Appointments() {
  const user = getUser();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/appointments/${user.id}`);
      setAppointments(data.appointments || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const cancel = async (appointmentId) => {
    try {
      await api.delete(`/appointments/${appointmentId}`);
      toast.success('Appointment cancelled');
      loadAppointments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not cancel appointment');
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Appointments</h1>
        <p className="mt-2 text-slate-600">View upcoming appointments and cancel when needed.</p>
      </div>

      {loading ? (
        <div className="panel p-6"><Spinner label="Loading appointments" /></div>
      ) : (
        <div className="space-y-4">
          {appointments.length === 0 && (
            <div className="panel p-6 text-sm text-slate-600">No appointments found.</div>
          )}
          {appointments.map((appointment) => (
            <article className="panel flex flex-wrap items-center justify-between gap-4 p-5" key={appointment.appointment_id}>
              <div>
                <h2 className="text-lg font-bold">{appointment.doctor_name}</h2>
                <p className="text-sm font-semibold text-blue-700">{appointment.specialization}</p>
                <p className="mt-2 text-sm text-slate-600">{appointment.hospital}, {appointment.city}</p>
                <p className="text-sm text-slate-600">{appointment.availability}</p>
                <p className="text-sm text-slate-600">{new Date(appointment.appointment_date).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-md px-3 py-2 text-sm font-bold ${appointment.status === 'Cancelled' ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                  {appointment.status}
                </span>
                <button className="btn-secondary" disabled={appointment.status === 'Cancelled'} onClick={() => cancel(appointment.appointment_id)} type="button">
                  <CalendarX size={16} />
                  Cancel
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Appointments;
