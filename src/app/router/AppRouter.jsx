import { Navigate, Route, Routes } from 'react-router-dom';
import { Home } from '../../modules/home/pages/Home';
import { About } from '../../modules/about/pages/About';
import Services from "../../modules/Services/pages/Services";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/about.html" element={<Navigate to="/about" replace />} />
      <Route path="/services" element={<Services />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
