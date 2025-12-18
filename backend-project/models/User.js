const db = require('../config/db');

class User {
    static async findByUsername(username) {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM users WHERE username = ?', 
                [username]
            );
            return rows[0]; 
        } catch (error) {
            throw error;
        }
    }
}

module.exports = User;