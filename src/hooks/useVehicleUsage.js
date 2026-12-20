import { useState } from 'react';

export default function useVehicleUsage() {
    const [usage, setUsageState] = useState(() => {
        const saved = sessionStorage.getItem('petrowatts-usage');
        return saved ? JSON.parse(saved) : { monthlyMileageKm: '', stateCode: '', veiculoId: '', electricveiculoId: '', monthlyCost: null };
    });
    const setUsage = (next) => setUsageState((current) => {
        const value = typeof next === 'function' ? next(current) : next;
        sessionStorage.setItem('petrowatts-usage', JSON.stringify(value));
        return value;
    });
    return [usage, setUsage];
}
