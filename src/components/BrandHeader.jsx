import { Link } from 'react-router-dom';
import logo from '../assets/img/favicon.ico';

export default function BrandHeader() {
    return (
        <header className="topbar">
            <Link className="brand" to="/" aria-label="Petrowatts página inicial">
                <img className="brand-mark" src={logo} alt="" aria-hidden="true" />
                <span>PetroWatts</span>
            </Link>
        </header>
    );
}
