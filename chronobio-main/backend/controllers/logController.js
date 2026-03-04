const db = require("../db");

const addLog = (req, res) => {

  const { sleep_hours, energy, focus, work_start } = req.body;
  // include user_id from decoded token placed by middleware
  const user_id = req.user && req.user.id;

  const sql = `
    INSERT INTO biological_logs (user_id, sleep_hours, energy, focus, work_start)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [user_id, sleep_hours, energy, focus, work_start], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Log added successfully" });

  });

};

module.exports = { addLog };