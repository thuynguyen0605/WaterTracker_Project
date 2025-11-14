import React, { useEffect, useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import { useNavigate } from 'react-router-dom';

interface HistoryItem {
  time: string;
  amount: number;
}

const HistoryScreen: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const { value } = await Preferences.get({ key: 'history' });
    setHistory(value ? JSON.parse(value) : []);
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#ffffcc', minHeight: '100vh' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Lịch sử uống nước</h2>
      <ul>
        {history.map((item, index) => (
          <li key={index}>
            {new Date(item.time).toLocaleTimeString()} - {item.amount} ml
          </li>
        ))}
      </ul>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button onClick={() => navigate('/')}>Quay lại</button>
      </div>
    </div>
  );
};

export default HistoryScreen;