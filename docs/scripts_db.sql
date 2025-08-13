CREATE DATABASE pd_jorge_henriquez_sierra;
USE pd_jorge_henriquez_sierra;

-- Platforms table
CREATE TABLE platforms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Customers table
CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    id_number VARCHAR(20) UNIQUE NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Invoices table
CREATE TABLE invoices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    number VARCHAR(20) UNIQUE NOT NULL,
    period VARCHAR(7) NOT NULL COMMENT 'Format: YYYY-MM',
    amount DECIMAL(12, 2) NOT NULL,
    paid DECIMAL(12, 2) NOT NULL DEFAULT 0,
    customer_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Transactions table
CREATE TABLE transactions (
    id VARCHAR(20) PRIMARY KEY,
    date DATETIME NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    status ENUM('completed', 'pending', 'failed') NOT NULL,
    type VARCHAR(50) NOT NULL DEFAULT 'invoice_payment',
    customer_id INT NOT NULL,
    invoice_id INT NOT NULL,
    platform_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (platform_id) REFERENCES platforms(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Insert initial platforms
INSERT INTO platforms (name) VALUES 
('Nequi'), 
('Daviplata');


SELECT * FROM customers;
SELECT * FROM invoices;
SELECT * FROM transactions;


/*advanced query*/
/*Total paid by each client*/
SELECT 
    c.id,
    c.name,
    c.id_number,
    SUM(t.amount) AS total_paid
FROM customers c
JOIN transactions t ON c.id = t.customer_id
WHERE t.status = 'completed'
GROUP BY c.id, c.name, c.id_number
ORDER BY total_paid DESC;

/*Pending invoices with customer and associated transaction information*/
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

/*List of transactions by platform*/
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
