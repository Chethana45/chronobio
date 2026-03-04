import { useState, useEffect } from 'react';
import axios from 'axios';
import Insights from './Insights.jsx';

function LogForm({ token }) {
  const [formData, setFormData] = useState({
    sleep_hours: '',
    energy: '',
    focus: '',
    work_start: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const [insights, setInsights] = useState([]);

  const fetchInsights = async () => {
    try {
      const config = { headers: {} };
      if (token) config.headers.Authorization = token;
      const res = await axios.get('/api/insights', config);
      if (res.data && res.data.trendData) {
        setInsights(res.data.trendData);
      }
    } catch (err) {
      console.error('Error fetching insights', err);
    }
  };

  useEffect(() => {
    if (token) fetchInsights();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const config = { headers: {} };
      if (token) config.headers.Authorization = token;
      await axios.post('/api/log', formData, config);
      setMessage('✅ Log added successfully!');
      setFormData({
        sleep_hours: '',
        energy: '',
        focus: '',
        work_start: ''
      });
      fetchInsights();
    } catch (error) {
      setMessage('❌ Error: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🧬 ChronoBio</h1>
        <p>Track your biological rhythms and optimize your productivity</p>
      </header>

      <main className="container">
        <div className="log-section">
          <form onSubmit={handleSubmit} className="log-form">
            <h2>Daily Log</h2>
            
            <div className="form-group">
              <label htmlFor="sleep_hours">Sleep Hours:</label>
              <input
                type="number"
                id="sleep_hours"
                name="sleep_hours"
                value={formData.sleep_hours}
                onChange={handleChange}
                placeholder="e.g., 8"
                step="0.5"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="energy">Energy Level (1-10):</label>
              <input
                type="number"
                id="energy"
                name="energy"
                value={formData.energy}
                onChange={handleChange}
                min="1"
                max="10"
                placeholder="e.g., 7"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="focus">Focus Level (1-10):</label>
              <input
                type="number"
                id="focus"
                name="focus"
                value={formData.focus}
                onChange={handleChange}
                min="1"
                max="10"
                placeholder="e.g., 8"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="work_start">Work Start Time:</label>
              <input
                type="time"
                id="work_start"
                name="work_start"
                value={formData.work_start}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Log'}
            </button>
          </form>

          {message && <p className={`message ${message.includes('✅') ? 'success' : 'error'}`}>{message}</p>}

          {insights.length > 0 && (
            <div className="insights">
              <h3>Energy & Focus Trends</h3>
              <Insights token={token} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default LogForm;