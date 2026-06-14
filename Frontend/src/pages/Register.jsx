import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { saveSession } from '../services/auth';
import Spinner from '../components/Spinner';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      saveSession(data);
      toast.success('Account created');
      navigate('/symptom-checker');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-76px)] max-w-md items-center px-4 py-10">
      <form className="panel w-full p-6" onSubmit={submit}>
        <h1 className="text-2xl font-bold">Create Account</h1>
        <p className="mt-2 text-sm text-slate-600">Book appointments with saved history.</p>
        <div className="mt-6 space-y-4">
          <input className="field" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="field" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="field" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="btn-primary w-full" disabled={loading} type="submit">
            {loading ? <Spinner label="Creating" /> : 'Register'}
          </button>
        </div>
        <p className="mt-5 text-center text-sm text-slate-600">
          Already registered? <Link className="font-semibold text-blue-700" to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}

export default Register;
