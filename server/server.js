// Imports
import cors from "cors"
import express from "express"
import { pool } from "./conexion_db.js"


const app = express();
app.use(cors()) 
app.use(express.json()) 

// CRUD Endpoints for Customers -------------------------------------------------

// get for obtein information of all customer
app.get('/api/customers', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM customers');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// get for obtein information of one customer
app.get('/api/customers/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM customers WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// post for load information of one customer
app.post('/api/customers', async (req, res) => {
    const { name, id_number, address, phone, email } = req.body;

    if (!name || !id_number || !address || !phone || !email) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO customers (name, id_number, address, phone, email) VALUES (?, ?, ?, ?, ?)',
            [name, id_number, address, phone, email]
        );
        res.status(201).json({ id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// put for update information of one customer
app.put('/api/customers/:id', async (req, res) => {
    const { name, id_number, address, phone, email } = req.body;

    if (!name || !id_number || !address || !phone || !email) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const [result] = await pool.query(
            'UPDATE customers SET name = ?, id_number = ?, address = ?, phone = ?, email = ? WHERE id = ?',
            [name, id_number, address, phone, email, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


//Delete for delete information of one customer
app.delete('/api/customers/:id', async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM customers WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Advanced queries endpoints
app.get('/api/reports/total-paid', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                t.id AS transaction_id,
                t.date,
                t.amount,
                t.status,
                p.name AS platform,
                c.name AS customer_name,
                c.id_number,
                i.number AS invoice_number
            FROM transactions t
            JOIN platforms p ON t.platform_id = p.id
            JOIN customers c ON t.customer_id = c.id
            JOIN invoices i ON t.invoice_id = i.id
            WHERE p.name = 'Nequi'
            ORDER BY t.date DESC;
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/reports/pending-invoices', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                i.number AS invoice_number,
                i.amount AS total_amount,
                i.paid AS amount_paid,
                (i.amount - i.paid) AS pending_amount,
                c.name AS customer_name,
                c.id_number,
                c.phone,
                t.id AS transaction_id,
                t.date AS transaction_date,
                t.amount AS transaction_amount,
                p.name AS platform
            FROM invoices i
            JOIN customers c ON i.customer_id = c.id
            LEFT JOIN transactions t ON i.id = t.invoice_id
            LEFT JOIN platforms p ON t.platform_id = p.id
            WHERE t.status = 'pending'
            ORDER BY pending_amount DESC;
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get('/api/reports/transactions', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                t.id AS transaction_id,
                t.date,
                t.amount,
                t.status,
                p.name AS platform,
                c.name AS customer_name,
                c.id_number,
                i.number AS invoice_number
            FROM transactions t
            JOIN platforms p ON t.platform_id = p.id
            JOIN customers c ON t.customer_id = c.id
            JOIN invoices i ON t.invoice_id = i.id
            WHERE p.name = 'Nequi'
            ORDER BY t.date DESC;
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});