// Dynamic arrays for customers and shipments
let customers = [];
let shipments = [];

function loadService(service) {
  const content = document.getElementById("content");

  if (service === "customers") {
    loadCustomers();
  } 
  else if (service === "shipments") {
    loadShipments();
  } 
  else if (service === "tracking") {
    loadTracking();
  } 
  else if (service === "reports") {
    loadReports();
  } 
  else if (service === "dashboard") {
    content.innerHTML = "<h2>Dashboard</h2><p>Welcome to the Microservices Gateway.</p>";
  }
}

// Customers Page
function loadCustomers() {
  const content = document.getElementById("content");
  let html = `<h2>Customers</h2>
    <form onsubmit="addCustomer(event)">
      <input type="text" id="custName" placeholder="Customer Name" required>
      <input type="text" id="custId" placeholder="Customer ID" required>
      <input type="text" id="custContact" placeholder="Contact" required>
      <button type="submit">Add Customer</button>
    </form>
    <ul>`;

  customers.forEach(c => {
    html += `<li>${c.name} (ID: ${c.id}, Contact: ${c.contact})</li>`;
  });
  html += "</ul>";
  content.innerHTML = html;
}

function addCustomer(event) {
  event.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const id = document.getElementById("custId").value.trim();
  const contact = document.getElementById("custContact").value.trim();

  customers.push({ id, name, contact });
  loadCustomers(); // refresh page
}
