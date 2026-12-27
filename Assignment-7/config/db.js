
const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    // Fix MySQL authentication
    ssl: false,
    enableKeepAlive: true
});

// Test database connection
db.getConnection()
    .then((connection) => {
        console.log("MySQL Connected Successfully");
        connection.release();
    })
    .catch((error) => {
        console.log("Database connection failed:", error);
    });

module.exports = db;
