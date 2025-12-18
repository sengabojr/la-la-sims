const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

router.get('/activity', protect, async (req, res) => {
    try {
        // Combines Stock In and Stock Out into one history list
        const query = `
            SELECT 'IN' as type, s.name, i.stock_in_quantity as qty, i.stock_in_date as date 
            FROM stock_ins i
            JOIN spare_parts s ON i.part_id = s.part_id
            UNION ALL
            SELECT 'OUT' as type, s.name, o.stock_out_quantity as qty, o.stock_out_date as date 
            FROM stock_outs o
            JOIN spare_parts s ON o.part_id = s.part_id
            ORDER BY date DESC
        `;
        const [rows] = await db.execute(query);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;