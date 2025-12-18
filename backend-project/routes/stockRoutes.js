const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

router.post('/in', protect, async (req, res) => {
    const { part_id, quantity, supplier, received_by } = req.body;
    
    // Get a connection for the transaction
    const connection = await db.getConnection();
    
    try {
        await connection.beginTransaction();

        // 1. Insert into stock_in table
        await connection.execute(
            'INSERT INTO stock_in (part_id, quantity, supplier, received_by, date_received) VALUES (?, ?, ?, ?, NOW())',
            [part_id, quantity, supplier, received_by]
        );

        // 2. Update spare_parts quantity
        await connection.execute(
            'UPDATE spare_parts SET stock_quantity = stock_quantity + ? WHERE part_id = ?',
            [quantity, part_id]
        );

        await connection.commit();
        res.status(201).json({ message: 'Stock updated successfully' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ message: error.message });
    } finally {
        connection.release();
    }
});


// Add this inside backend-project/routes/stockRoutes.js

router.post('/out', protect, async (req, res) => {
    const { part_id, quantity, reason, issued_to } = req.body;
    const connection = await db.getConnection();
    
    try {
        await connection.beginTransaction();

        // 1. Check if enough stock exists
        const [rows] = await connection.execute(
            'SELECT stock_quantity FROM spare_parts WHERE part_id = ?', 
            [part_id]
        );
        
        if (rows[0].stock_quantity < quantity) {
            throw new Error('Insufficient stock available!');
        }

        // 2. Insert into stock_out
        await connection.execute(
            'INSERT INTO stock_out (part_id, quantity, reason, issued_to, date_out) VALUES (?, ?, ?, ?, NOW())',
            [part_id, quantity, reason, issued_to]
        );

        // 3. Subtract from spare_parts
        await connection.execute(
            'UPDATE spare_parts SET stock_quantity = stock_quantity - ? WHERE part_id = ?',
            [quantity, part_id]
        );

        await connection.commit();
        res.status(201).json({ message: 'Stock-out recorded successfully' });
    } catch (error) {
        await connection.rollback();
        res.status(400).json({ message: error.message });
    } finally {
        connection.release();
    }
});

module.exports = router;