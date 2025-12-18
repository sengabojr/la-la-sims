const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

router.get('/summary', protect, async (req, res) => {
    try {
        // 1. Total Spare Parts Count
        const [totalRes] = await db.execute('SELECT COUNT(*) as count FROM spare_parts');
        
        // 2. Low Stock Count (Items with less than 10 units)
        const [lowStockRes] = await db.execute('SELECT COUNT(*) as count FROM spare_parts WHERE quantity < 10');

        // 3. Sum of today's Stock Out quantity
        const [todayOutRes] = await db.execute(
            'SELECT SUM(quantity) as total FROM stock_out WHERE DATE(date_out) = CURDATE()'
        );

        // 4. Recent Activity (Last 5 transactions)
        const [recentRes] = await db.execute(`
            (SELECT 'IN' as type, p.name, s.quantity, s.date_received as date 
             FROM stock_in s JOIN spare_parts p ON s.part_id = p.part_id)
            UNION ALL
            (SELECT 'OUT' as type, p.part_name, s.quantity, s.date_out as date 
             FROM stock_out s JOIN spare_parts p ON s.part_id = p.part_id)
            ORDER BY date DESC LIMIT 5
        `);

        res.json({
            totalParts: totalRes[0].count,
            lowStock: lowStockRes[0].count,
            todayOut: todayOutRes[0].total || 0,
            recentActivity: recentRes
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching dashboard data" });
    }
});

module.exports = router;