const db = require('../config/db');

exports.getAllParts = async (req, res) => {
    const [rows] = await db.execute('SELECT * FROM spare_parts ORDER BY created_at DESC');
    res.json(rows);
};

exports.addPart = async (req, res) => {
    const { part_name, part_number, category, stock_quantity, unit_price } = req.body;
    try {
        await db.execute(
            'INSERT INTO spare_parts (part_name, part_number, category, stock_quantity, unit_price) VALUES (?, ?, ?, ?, ?)',
            [part_name, part_number, category, stock_quantity, unit_price]
        );
        res.status(201).json({ message: 'Part added successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};