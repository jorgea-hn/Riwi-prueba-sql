# Financial Management System

A system to organize and manage financial data from Fintech platforms like Nequi and Daviplata.

## Technologies Used
- Backend: Node.js, Express, MySQL
- Frontend: HTML, CSS, JavaScript

## Estructura del proyecto

```bash
prueba4/
│
├── app/ # Frontend (HTML, CSS, JS)
├── docs/ # Documentation
├── server/ # Backend
├── index.html 
├── .env # environment variables
├── .gitignore
└── README.md
```

## Setup Instructions
1. Clone the repo `git clone https://github.com/jorgea-hn/Riwi-prueba-sql.git`
2. Create the database using the provided SQL script
3. Install dependencies: `npm install`
4. Create file .env with environment variables

    ```bash
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=password
    DB_NAME=db_name
    DB_PORT=3306
    ```

5. Run the server: `node server/server.js`
6. Load initial data: `node server/seeders/loadData.js`
7. Run the front: `npm run dev`

## API Endpoints

### Customers CRUD
- `GET /api/customers` - List all customers
- `GET /api/customers/:id` - Get single customer
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Advanced Reports
- `GET /api/reports/total-paid` - Total paid by each customer
- `GET /api/reports/pending-invoices` - Pending invoices with customer info
- `GET /api/reports/transactions` - Transactions by platform

## Data Model
![Relational Model Diagram](docs/diagrama_prueba.drawio.svg)

## Developer Information
- Name: Jorge Henriquez Novoa
- Clan: Sierra
- Email: jorgeahenriqueznovoa@gmail.com