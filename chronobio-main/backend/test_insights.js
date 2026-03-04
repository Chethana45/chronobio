async function run() {
  try {
    const loginRes = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    const loginJson = await loginRes.json();
    console.log('login res data:', loginJson);
    const token = loginJson.token;
    console.log('token raw:', token);
    // locally verify token using same secret
    try {
      const jwt = require('jsonwebtoken');
      const secret = process.env.JWT_SECRET || 'secretkey123';
      const decoded = jwt.verify(token, secret);
      console.log('local verify decoded:', decoded);
    } catch (e) {
      console.error('local verify failed:', e && e.message ? e.message : e);
    }

    const insightsRes = await fetch('http://localhost:5000/api/insights', {
      method: 'GET',
      headers: { Authorization: token }
    });
    const insightsJson = await insightsRes.json();
    console.log('insights response status:', insightsRes.status);
    console.log('insights body:', insightsJson);
  } catch (err) {
    console.error('Error', err && err.message ? err.message : err);
  }
}

run();
