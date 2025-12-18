// backend-project/hashGenerator.js
const bcrypt = require('bcryptjs');

const passwordToHash = 'Admin!123';

async function generateHash() {
    console.log(`Hashing password: ${passwordToHash}`);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(passwordToHash, salt);

    console.log(hashedPassword);

    // You can also test the comparison here:
    const isMatch = await bcrypt.compare(passwordToHash, hashedPassword);
    console.log(`Password match test successful: ${isMatch}`);
}

generateHash();