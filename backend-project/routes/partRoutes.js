const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

// 1. GET ALL PARTS
router.get('/', protect, async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM spare_parts ORDER BY part_id DESC');
        res.json(rows);
    } catch (error) {
        console.error("SQL Error:", error.message);
        res.status(500).json({ message: "Database Error", error: error.message });
    }
});

// 2. GET SINGLE PART (For Edit Form)
router.get('/:id', protect, async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM spare_parts WHERE part_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: "Part not found" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. CREATE NEW PART
router.post('/', protect, async (req, res) => {
    const { name, category, quantity, unit_price } = req.body;
    const total_price = Number(quantity) * Number(unit_price);

    try {
        await db.execute(
            'INSERT INTO spare_parts (name, category, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)',
            [name, category, quantity, unit_price, total_price]
        );
        res.status(201).json({ message: "Part added successfully" });
    } catch (error) {
        res.status(500).json({ message: "Insert Error", error: error.message });
    }
});

// 4. UPDATE PART
router.put('/:id', protect, async (req, res) => {
    const { name, category, quantity, unit_price } = req.body;
    const total_price = Number(quantity) * Number(unit_price);

    try {
        await db.execute(
            'UPDATE spare_parts SET name=?, category=?, quantity=?, unit_price=?, total_price=? WHERE part_id=?',
            [name, category, quantity, unit_price, total_price, req.params.id]
        );
        res.json({ message: "Update successful" });
    } catch (error) {
        res.status(500).json({ message: "Update Error", error: error.message });
    }
});

// 5. DELETE PART
router.delete('/:id', protect, async (req, res) => {
    try {
        await db.execute('DELETE FROM spare_parts WHERE part_id = ?', [req.params.id]);
        res.json({ message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Delete Error", error: error.message });
    }
});

module.exports = router;