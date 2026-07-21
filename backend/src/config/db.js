const mongoose = require('mongoose');

async function main() {
    
    await mongoose.connect(process.env.db_connect)
    .then(() => {
        console.log("MongoDB Connected Successfully! ");
    }).catch((err) => {
        console.error("Database connection error:", err);
    });
}

module.exports = main;