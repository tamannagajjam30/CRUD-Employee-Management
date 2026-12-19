
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET: Display all employees
router.get('/', (req, res) => {
    db.query('SELECT * FROM employees', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// POST: Add a new employee
router.post('/', (req, res) => {
    const { name, department, role, salary, join_date } = req.body;

    if (!name || !department || !role || salary === undefined || !join_date ||
        !Number.isFinite(Number(salary)) || Number(salary) < 0) {
        return res.status(400).json({ message: 'Please enter valid employee details.' });
    }

    const sql = 'INSERT INTO employees (name, department, role, salary, join_date) VALUES (?, ?, ?, ?, ?)';

    db.query(sql, [name, department, role, salary, join_date], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            message: 'Employee added successfully!',
            id: result.insertId
        });
    });
});

// PUT: Update an employee
router.put('/:id', (req, res) => {
    const { name, department, role, salary, join_date } = req.body;

    if (!name || !department || !role || salary === undefined || !join_date ||
        !Number.isFinite(Number(salary)) || Number(salary) < 0) {
        return res.status(400).json({ message: 'Please enter valid employee details.' });
    }

    const sql = 'UPDATE employees SET name=?, department=?, role=?, salary=?, join_date=? WHERE id=?';

    db.query(sql, [name, department, role, salary, join_date, req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Employee not found.' });
        }
        res.json({ message: 'Employee updated successfully!' });
    });
});

// DELETE: Delete an employee
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM employees WHERE id = ?', [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Employee not found.' });
        }
        res.json({ message: 'Employee deleted successfully!' });
    });
});

module.exports = router;
