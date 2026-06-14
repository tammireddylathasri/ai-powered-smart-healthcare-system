import { CalendarClock, CalendarPlus, MapPin, Phone, Star } from 'lucide-react';

function DoctorCard({ doctor, onBook }) {
  return (
    <article className="panel flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{doctor.doctor_name}</h3>
          <p className="text-sm font-semibold text-blue-700">{doctor.specialization}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-sm font-semibold text-amber-700">
          <Star size={15} fill="currentColor" />
          {doctor.rating}
        </span>
      </div>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <CalendarClock size={15} />
          {doctor.availability}
        </p>
        <p>{doctor.experience} years experience</p>
        <p>{doctor.hospital}</p>
        <p className="flex items-center gap-2">
          <MapPin size={15} />
          {doctor.city}
        </p>
        <p className="flex items-center gap-2">
          <Phone size={15} />
          {doctor.phone}
        </p>
      </div>
      <button className="btn-primary mt-5" onClick={() => onBook?.(doctor)} type="button">
        <CalendarPlus size={16} />
        Book Appointment
      </button>
    </article>
  );
}

export default DoctorCard;
