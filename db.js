const { Pool } = require('pg');

const pool = new Pool({
    database: 'zad_db',
    user: 'postgres',
    password: 'Zad@198000',
    host: 'localhost',
    port: 5432
});

async function testConnection() {
    try {
        const client = await pool.connect();
        console.log('✅ تم الاتصال بقاعدة البيانات بنجاح');
        client.release();
    } catch (error) {
        console.error('❌ خطأ في الاتصال:', error.message);
    }
}

module.exports = { pool, testConnection };