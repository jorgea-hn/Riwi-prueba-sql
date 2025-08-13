import fs from 'fs';
import path from "path"
import csv from "csv-parser"
import { pool } from "../conexion_db.js"

//Function to load all Excel data
async function loadData() {
    // 
    const rutaArchivo = path.resolve('server/data/data.csv');

    // Insert platforms if they don't exist
    await pool.query("INSERT IGNORE INTO platforms (name) VALUES ('Nequi'), ('Daviplata')");

    const results = [];
    
    fs.createReadStream(rutaArchivo)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            for (const row of results) {
                try {
                    // Insert or get customer
                    const [customer] = await pool.query(
                        'INSERT IGNORE INTO customers (name, id_number, address, phone, email) VALUES (?, ?, ?, ?, ?)',
                        [row['Nombre del Cliente'], row['Número de Identificación'], row['Dirección'], row['Teléfono'], row['Correo Electrónico']]
                    );

                    // Get customer ID
                    const [customerData] = await pool.query(
                        'SELECT id FROM customers WHERE id_number = ?',
                        [row['Número de Identificación']]
                    );
                    const customerId = customerData[0].id;

                    // Insert invoice
                    const [invoice] = await pool.query(
                        'INSERT INTO invoices (number, period, amount, paid, customer_id) VALUES (?, ?, ?, ?, ?)',
                        [row['Número de Factura'], row['Periodo de Facturación'], row['Monto Facturado'], row['Monto Pagado'],  customerId]
                    );

                    // Get platform ID
                    const [platform] = await pool.query(
                        'SELECT id FROM platforms WHERE name = ?',
                        [row['Plataforma Utilizada']]
                    );
                    const platformId = platform[0].id;

                    // Insert transaction
                    const transactionStatus = row['Estado de la Transacción'] === 'Completada' ? 'completed' : 
                                           (row['Estado de la Transacción'] === 'Pendiente' ? 'pending' : 'failed');
                    
                    await pool.query(
                        'INSERT INTO transactions (id, date, amount, status, customer_id, invoice_id, platform_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                        [row['ID de la Transacción'], row['Fecha y Hora de la Transacción'], row['Monto de la Transacción'], 
                        transactionStatus, customerId, invoice.insertId, platformId]
                    );
                } catch (err) {
                    console.error(`Error processing row ${row['ID de la Transacción']}:`, err.message);
                }
            }
            console.log('Data loading completed');
            process.exit(0);
        });
}


// load all Excel data
loadData();