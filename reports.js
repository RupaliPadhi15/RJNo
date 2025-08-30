function loadReports() {
  const content = document.getElementById("content");
  const delivered = shipments.filter(s => s.status.includes("Delivered")).length;
  const pending = shipments.length - delivered;

  content.innerHTML = `
    <h2>Reports</h2>
    <p><strong>Total Shipments:</strong> ${shipments.length}</p>
    <p><strong>Delivered:</strong> ${delivered}</p>
    <p><strong>Pending:</strong> ${pending}</p>
  `;
}
