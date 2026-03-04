import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Insights({ token }) {
  const [trendData, setTrendData] = useState([]);
  const [error, setError] = useState('');

  const fetchInsights = async () => {
    try {
      const config = { headers: {} };
      if (token) config.headers.Authorization = token;
      const res = await fetch('/api/insights', config);
      const json = await res.json();
      if (res.ok) {
        setTrendData(json.trendData || []);
      } else {
        setError(json.message || 'Failed to load insights');
      }
    } catch (err) {
      setError(err.message || 'Error fetching insights');
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  if (error) {
    return <p className="message error">{error}</p>;
  }

  if (!trendData.length) {
    return <p>No trend data available yet.</p>;
  }

  const labels = trendData.map((d) => d.day);
  const data = {
    labels,
    datasets: [
      {
        label: 'Energy',
        data: trendData.map((d) => d.energy),
        borderColor: 'rgba(102,126,234,0.8)',
        backgroundColor: 'rgba(102,126,234,0.4)',
        tension: 0.3
      },
      {
        label: 'Focus',
        data: trendData.map((d) => d.focus),
        borderColor: 'rgba(118,75,162,0.8)',
        backgroundColor: 'rgba(118,75,162,0.4)',
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Energy & Focus Trends'
      }
    }
  };

  return <Line options={options} data={data} />;
}

export default Insights;