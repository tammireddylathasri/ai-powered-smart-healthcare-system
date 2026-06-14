import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SymptomChecker from './pages/SymptomChecker';
import Doctors from './pages/Doctors';
import ReportSummary from './pages/ReportSummary';
import Appointments from './pages/Appointments';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/report-summary" element={<ReportSummary />} />
          <Route
            path="/appointments"
            element={(
              <ProtectedRoute>
                <Appointments />
              </ProtectedRoute>
            )}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
