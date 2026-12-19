import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import VehicleDataPage from './pages/VehicleDataPage';
import ElectricVehiclesPage from './pages/ElectricVehiclesPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return <AppShell><Routes><Route path="/" element={<VehicleDataPage />} /><Route path="/electricos" element={<ElectricVehiclesPage />} /><Route path="/dashboard/:vehicleId" element={<DashboardPage />} /><Route path="/404" element={<NotFoundPage />} /><Route path="*" element={<Navigate to="/404" replace />} /></Routes></AppShell>;
}
