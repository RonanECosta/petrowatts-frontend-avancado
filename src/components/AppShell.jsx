import BrandHeader from './BrandHeader';
import FooterNavigation from './FooterNavigation';

export default function AppShell({ children }) {
    return (
        <div className="app-shell">
            <BrandHeader />
            <main>{children}</main>
            <FooterNavigation />
        </div>
    );
}
