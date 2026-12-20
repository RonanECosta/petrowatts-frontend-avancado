import { Link, NavLink, useLocation } from 'react-router-dom';
import useVehicleUsage from '../hooks/useVehicleUsage';

export default function AppShell({ children }) {
    const [usage] = useVehicleUsage();
    const location = useLocation();
    const savedUsage = sessionStorage.getItem('petrowatts-usage');
    const savedElectricveiculoId = savedUsage
        ? JSON.parse(savedUsage).electricveiculoId
        : '';
    const selectedElectricveiculoId = usage.electricveiculoId || savedElectricveiculoId;
    const dashboardPath = selectedElectricveiculoId
        ? `/dashboard/${selectedElectricveiculoId}`
        : '/veiculos-eletricos';
    const isDashboard = location.pathname.startsWith('/dashboard/');

    return (
        <div className="app-shell">
            <header className="topbar">
                <Link className="brand" to="/" aria-label="Petrowatts página inicial">
                    <span className="brand-mark" aria-hidden="true">⚡</span>
                    <span>PetroWatts</span>
                </Link>
            </header>
            <main>{children}</main>
            <nav className="bottom-nav" aria-label="Etapas do simulador">
                <NavLink end to="/">INTRODUÇÃO</NavLink>
                <NavLink to="/veiculo-atual">VEÍCULO ATUAL</NavLink>
                <NavLink to="/veiculos-eletricos">VEÍCULO ELÉTRICO</NavLink>
                <Link className={isDashboard ? 'active' : ''} to={dashboardPath}>DASHBOARD</Link>
            </nav>
        </div>
    );
}
