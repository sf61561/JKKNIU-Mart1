import mysql from 'mysql2/promise';

const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'jkkniu-mart'
})

console.log('Database connected successfully');

export default db;