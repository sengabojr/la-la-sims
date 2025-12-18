const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

// @route   POST /api/stockin
// @desc    Record stock in and update master inventory quantity & total_price
router.post('/', protect, async (req, res) => {
    const { part_id, stock_in_quantity, stock_in_date } = req.body;

    // Start a Transaction to ensure both tables update or neither does
    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
        // 1. Insert into stock_ins table
        await connection.execute(
            'INSERT INTO stock_ins (part_id, stock_in_quantity, stock_in_date) VALUES (?, ?, ?)',
            [part_id, stock_in_quantity, stock_in_date]
        );

        // 2. Update spare_parts: Add quantity and recalculate total_price
        // Logic: new_total_price = (old_qty + in_qty) * unit_price
        await connection.execute(
            `UPDATE spare_parts 
             SET quantity = quantity + ?, 
                 total_price = (quantity + ?) * unit_price 
             WHERE part_id = ?`,
            [stock_in_quantity, stock_in_quantity, part_id]
        );

        await connection.commit();
        res.status(201).json({ message: "Stock updated successfully" });
    } catch (error) {
        await connection.rollback();
        console.error("Stock In Transaction Error:", error.message);
        res.status(500).json({ message: "Transaction failed", error: error.message });
    } finally {
        connection.release();
    }
});

module.exports = router;