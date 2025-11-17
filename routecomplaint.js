const express = require('express');
const router = express.Router();
const db = require('../db');

// Add Complaint
router.post('/', (req, res) => {
    const { user_id, problem_text, location, urgency } = req.body;

    db.query("INSERT INTO complaints (user_id, problem_text, location, urgency, status) VALUES (?, ?, ?, ?, ?)",
        [user_id, problem_text, location, urgency, "Pending"],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json({ message: "✅ Complaint Registered", complaintId: result.insertId });
        }
    );
});

// Get Complaints by User
router.get('/:user_id', (req, res) => {
    const userId = req.params.user_id;

    db.query("SELECT * FROM complaints WHERE user_id = ?", [userId], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Admin: Update Complaint Status
router.put('/:id/status', (req, res) => {
    const complaintId = req.params.id;
    const { status, provider_id } = req.body;

    db.query("UPDATE complaints SET status=?, provider_id=? WHERE id=?",
        [status, provider_id, complaintId],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json({ message: "✅ Complaint Status Updated" });
        }
    );
});

module.exports = router;
