import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import api from '../services/api';
import DoctorCard from '../components/DoctorCard';
import Spinner from '../components/Spinner';

const specializations = [
  'All',
  'General Physician',
  'Cardiologist',
  'Dermatologist',
  'Gastroenterologist',
  'ENT Specialist',
  'Orthopedic'
];

function Doctors() {
  const location = useLocation();
  const navigate = useNavigate();
  const [specialization, setSpecialization] = useState(location.state?.specialization || 'All');
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const loadDoctors = async () => {
      setLoading(true);
      try {
        const endpoint = specialization === 'All' ? '/doctors' : `/doctors/${encodeURIComponent(specialization)}`;
        const { data } = await api.get(endpoint);
        setDoctors(data.doctors || []);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Could not load doctors');
      } finally {
        setLoading(false);
      }
    };

    loadDoctors();
  }, [specialization]);

  const openBooking = (doctor) => {
    if (!localStorage.getItem('token')) {
      toast.error('Please login to book an appointment');
      navigate('/login');
      return;
    }

    setSelectedDoctor(doctor);
  };

  const book = async (event) => {
    event.preventDefault();
    if (!appointmentDate) {
      toast.error('Select an appointment date and time');
      return;
    }

    setBooking(true);
    try {
      await api.post('/appointments', {
        doctor_id: selectedDoctor.doctor_id,
        appointment_date: appointmentDate.replace('T', ' ')
      });
      toast.success('Appointment booked');
      navigate('/appointments');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Doctor Recommendations</h1>
          <p className="mt-2 text-slate-600">Filter by specialization and book an appointment.</p>
        </div>
        <select className="field max-w-xs" value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
          {specializations.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="panel p-6"><Spinner label="Loading doctors" /></div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard doctor={doctor} key={doctor.doctor_id} onBook={openBooking} />
          ))}
        </div>
      )}

      {selectedDoctor && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/45 px-4">
          <form className="panel w-full max-w-md p-5" onSubmit={book}>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Book Appointment</h2>
                <p className="mt-1 text-sm text-slate-600">{selectedDoctor.doctor_name}</p>
              </div>
              <button className="rounded-md p-2 text-slate-500 hover:bg-slate-100" onClick={() => setSelectedDoctor(null)} type="button">
                <X size={18} />
              </button>
            </div>
            <label className="mb-2 block text-sm font-semibold">Appointment date and time</label>
            <input
              className="field"
              min={new Date().toISOString().slice(0, 16)}
              onChange={(event) => setAppointmentDate(event.target.value)}
              type="datetime-local"
              value={appointmentDate}
            />
            <button className="btn-primary mt-5 w-full" disabled={booking} type="submit">
              {booking ? <Spinner label="Booking" /> : 'Confirm Appointment'}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

export default Doctors;
