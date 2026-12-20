import { Link, NavLink, useLocation } from 'react-router-dom';
import useVehicleUsage from '../hooks/useVehicleUsage';

export default function FooterNavigation() {
    const [usage] = useVehicleUsage();
    const location = useLocation();
    const savedUsage = sessionStorage.getItem('petrowatts-usage');
    const savedElectricVehicleId = savedUsage
        ? JSON.parse(savedUsage).electricveiculoId
        : '';
    const selectedElectricVehicleId = usage.electricveiculoId || savedElectricVehicleId;
    const dashboardPath = selectedElectricVehicleId
        ? `/dashboard/${selectedElectricVehicleId}`
        : '/veiculos-eletricos';
    const isDashboard = location.pathname.startsWith('/dashboard/');

    return (
        <nav className="bottom-nav" aria-label="Etapas do simulador">
            <NavLink end to="/">INTRODUÇÃO</NavLink>
            <NavLink to="/veiculo-atual">VEÍCULO ATUAL</NavLink>
            <NavLink to="/veiculos-eletricos">VEÍCULO ELÉTRICO</NavLink>
            <Link className={isDashboard ? 'active' : ''} to={dashboardPath}>DASHBOARD</Link>
        </nav>
    );
}
