const API_URL = "http://localhost:3000/api/customers";
const customersTable = document.getElementById("CustomersTable");
const customersForm = document.getElementById("customersForm");

// get customers
async function loadCustomers() {
    const res = await fetch(API_URL);
    const data = await res.json();

    customersTable.innerHTML = "";
    data.forEach(c => {
        customersTable.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${c.name}</td>
                <td>${c.id_number}</td>
                <td>${c.address}</td>
                <td>${c.phone}</td>
                <td>${c.email}}</td>
                
            </tr>
        `;
    });
}

// Inicializar
loadCustomers();
