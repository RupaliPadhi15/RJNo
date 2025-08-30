function loadTracking() {
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Track Shipment</h2>
    <input type="text" id="trackingId" placeholder="Enter Tracking ID">
    <button onclick="trackShipment()">Check Status</button>
    <div id="track-result" style="margin-top:20px;"></div>
  `;
}

function trackShipment() {
  const tid = document.getElementById("trackingId").value.trim();
  const shipment = shipments.find(s => s.trackingId === tid);
  const result = document.getElementById("track-result");

  if (!shipment) {
    result.innerHTML = `<p style="color:red;">No shipment found for Tracking ID: ${tid}</p>`;
    return;
  }

  const cust = customers.find(c => c.id === shipment.customerId);

  let color = "gray";
  if (shipment.status.includes("Delivered")) color = "green";
  else if (shipment.status.includes("Out for Delivery")) color = "orange";
  else if (shipment.status.includes("In Transit")) color = "blue";

  result.innerHTML = `
    <h3>Tracking Details</h3>
    <p><strong>Customer:</strong> ${cust.name} (ID: ${cust.id})</p>
    <p><strong>Contact:</strong> ${cust.contact}</p>
    <p><strong>Tracking ID:</strong> ${shipment.trackingId}</p>
    <p><strong>Status:</strong> 
      <span style="color:white; background-color:${color}; padding:4px 8px; border-radius:5px;">
        ${shipment.status}
      </span>
    </p>
    <p><strong>ETA:</strong> ${shipment.eta}</p>
  `;
}
