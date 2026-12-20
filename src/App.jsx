import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import IntroductionPage from './pages/IntroductionPage';
import VehicleDataPage from './pages/VehicleDataPage';
import ElectricVehiclesPage from './pages/ElectricVehiclesPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
    return (
        <AppShell>
            <Routes>
                <Route path="/" element={<IntroductionPage />} />
                <Route path="/veiculo-atual" element={<VehicleDataPage />} />
                <Route path="/veiculos-eletricos" element={<ElectricVehiclesPage />} />
                <Route path="/dashboard/:veiculoId" element={<DashboardPage />} />
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
        </AppShell>
    );
}
