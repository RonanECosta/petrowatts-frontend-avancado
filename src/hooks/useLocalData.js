import { useEffect, useState } from 'react';
import data from '../data/index.js';

export default function useLocalData() {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setState((current) => ({ ...current, loading: true, error: null }));
    const timer = window.setTimeout(() => {
      try {
        if (!data?.fossilVehicles || !data?.electricVehicles || !data?.tariffs) throw new Error('Dados locais incompletos');
        setState({ data, loading: false, error: null });
      } catch (error) {
        setState({ data: null, loading: false, error: error.message });
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [attempt]);

  return { ...state, reload: () => setAttempt((current) => current + 1) };
}
