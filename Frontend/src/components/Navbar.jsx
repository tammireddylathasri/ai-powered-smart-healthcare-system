import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Activity, CalendarDays, FileText, LogOut, Stethoscope, UserRound } from 'lucide-react';
import { clearSession, getUser } from '../services/auth';

const navItems = [
  { to: '/symptom-checker', label: 'Symptoms', icon: Activity },
  { to: '/doctors', label: 'Doctors', icon: Stethoscope },
  { to: '/report-summary', label: 'Reports', icon: FileText },
  { to: '/appointments', label: 'Appointments', icon: CalendarDays }
];

function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    clearSession();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-blue-700">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-white">
            <Stethoscope size={20} />
          </span>
          Smart Healthcare Assistant
        </Link>

        <nav className="flex flex-wrap items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="hidden items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700 sm:inline-flex">
                <UserRound size={16} />
                {user.name}
              </span>
              <button className="btn-secondary" onClick={logout} type="button">
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <Link className="btn-primary" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
