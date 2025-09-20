function loadReservations() {
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  let listDiv = document.getElementById("reservationsList");
  listDiv.innerHTML = ""; // Clear previous content

  if (reservations.length === 0) {
    listDiv.innerHTML = "<p>No reservations yet.</p>";
    return;
  }

  reservations.forEach((res, index) => {
    let item = document.createElement("div");
    item.classList.add("reservation-item");
    item.innerHTML = `
      <p><strong>${index + 1}. ${res.name}</strong> - ${res.guests} guests</p>
      <p>Order: ${res.menu.length > 0 ? res.menu.join(", ") : "No items selected"}</p>
      <button onclick="deleteReservation(${index})">Delete</button>
      <hr>
    `;
    listDiv.appendChild(item);
  });
}

function deleteReservation(index) {
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  reservations.splice(index, 1); // Remove selected reservation
  localStorage.setItem("reservations", JSON.stringify(reservations));
  loadReservations(); // Refresh list
}

function clearAllReservations() {
  if (confirm("Are you sure you want to clear ALL reservations?")) {
    localStorage.removeItem("reservations");
    loadReservations();
  }
}

window.onload = loadReservations;