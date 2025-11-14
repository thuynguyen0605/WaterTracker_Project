import React, { useEffect, useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { useNavigate } from 'react-router-dom';

const HomeScreen: React.FC = () => {
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    loadTotal();
  }, []);

  const loadTotal = async () => {
    const { value } = await Preferences.get({ key: 'totalWater' });
    setTotal(value ? parseInt(value) : 0);
  };

  const addWater = async (amount: number) => {
    const newTotal = total + amount;
    setTotal(newTotal);

    await Preferences.set({ key: 'totalWater', value: newTotal.toString() });

    const { value: histValue } = await Preferences.get({ key: 'history' });
    const history = histValue ? JSON.parse(histValue) : [];
    history.push({ time: new Date().toISOString(), amount });
    await Preferences.set({ key: 'history', value: JSON.stringify(history) });

    Haptics.impact({ style: ImpactStyle.Medium });
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#cceeff', height: '100vh' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>{total} ml</h1>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
        <button onClick={() => addWater(100)}>+100ml</button>
        <button onClick={() => addWater(200)}>+200ml</button>
        <button onClick={() => addWater(300)}>+300ml</button>
      </div>
      <button onClick={() => navigate('/history')}>Xem Lịch Sử</button>
    </div>
  );
};

export default HomeScreen;