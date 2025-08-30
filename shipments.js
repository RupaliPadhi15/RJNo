// Shipments Page
function loadShipments() {
  const content = document.getElementById("content");

  let html = `<h2>Shipments</h2>
    <form onsubmit="addShipment(event)">
      <input type="text" id="trackId" placeholder="Tracking ID" required>
      <select id="status">
        <option value="In Transit 📦">In Transit 📦</option>
        <option value="Out for Delivery 🚚">Out for Delivery 🚚</option>
        <option value="Delivered ✅">Delivered ✅</option>
      </select>
      <input type="text" id="eta" placeholder="ETA e.g., 30-Aug-2025" required>
      <input type="text" id="custRefId" placeholder="Customer ID" required>
      <button type="submit">Add Shipment</button>
    </form>
    <ul>`;

  shipments.forEach(s => {
    html += `<li>Tracking ID: ${s.trackingId}, Status: ${s.status}, ETA: ${s.eta}, Customer ID: ${s.customerId}</li>`;
  });
  html += "</ul>";
  content.innerHTML = html;
}

function addShipment(event) {
  event.preventDefault();
  const trackingId = document.getElementById("trackId").value.trim();
  const status = document.getElementById("status").value;
  const eta = document.getElementById("eta").value.trim();
  const customerId = document.getElementById("custRefId").value.trim();

  shipments.push({ trackingId, status, eta, customerId });
  loadShipments(); // refresh page
}
