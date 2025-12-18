const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

router.get('/stats', protect, async (req, res) => {
    try {
        // 1. Total Number of Spare Parts
        const [partsCount] = await db.execute('SELECT COUNT(*) as total FROM spare_parts');
        
        // 2. Total Inventory Value (Sum of total_price)
        const [totalValue] = await db.execute('SELECT SUM(total_price) as value FROM spare_parts');
        
        // 3. Low Stock Items (Quantity less than 10)
        const [lowStock] = await db.execute('SELECT COUNT(*) as total FROM spare_parts WHERE quantity < 10');

        res.json({
            totalParts: partsCount[0].total,
            inventoryValue: totalValue[0].value || 0,
            lowStockCount: lowStock[0].total
        });
    } catch (error) {
        res.status(500).json({ message: "Dashboard error", error: error.message });
    }
});

module.exports = router;