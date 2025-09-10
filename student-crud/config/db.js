const mysql =require('mysql2');

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Sameer@1234',
    database:'school_db',
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed", err);
        return;
    }
    console.log("Database connected successfully");
});

module.exports = db;// Export database connection so we can use it elsewhere
