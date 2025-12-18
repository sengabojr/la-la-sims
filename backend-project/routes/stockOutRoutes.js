const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

router.post('/', protect, async (req, res) => {
    const { part_id, stock_out_quantity, stock_out_date } = req.body;
    const qtyOut = Number(stock_out_quantity);

    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
        // 1. Check current availability
        const [rows] = await connection.execute(
            'SELECT quantity FROM spare_parts WHERE part_id = ?', 
            [part_id]
        );

        if (rows.length === 0) throw new Error("Part not found.");
        if (rows[0].quantity < qtyOut) throw new Error("Insufficient stock available.");

        // 2. Record the Stock Out
        await connection.execute(
            'INSERT INTO stock_outs (part_id, stock_out_quantity, stock_out_date) VALUES (?, ?, ?)',
            [part_id, qtyOut, stock_out_date]
        );

        // 3. Update Master Inventory (Automation)
        await connection.execute(
            `UPDATE spare_parts 
             SET quantity = quantity - ?, 
                 total_price = (quantity - ?) * unit_price 
             WHERE part_id = ?`,
            [qtyOut, qtyOut, part_id]
        );

        await connection.commit();
        res.status(201).json({ message: "Stock deducted successfully" });
    } catch (error) {
        await connection.rollback();
        res.status(400).json({ message: error.message });
    } finally {
        connection.release();
    }
});

module.exports = router;