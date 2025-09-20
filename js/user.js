let lastReservationIndex = null; // Track the last submitted reservation

document.getElementById("reservationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let guests = document.getElementById("guests").value;

  // Get selected menu items
  let menuItems = [];
  document.querySelectorAll('input[name="menu"]:checked').forEach(item => {
    menuItems.push(item.value);
  });

  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

  if (lastReservationIndex !== null) {
    // Update existing reservation
    reservations[lastReservationIndex] = { name, guests, menu: menuItems };
    lastReservationIndex = null;
  } else {
    // Add new reservation
    reservations.push({ name, guests, menu: menuItems });
    lastReservationIndex = reservations.length - 1;
  }

  localStorage.setItem("reservations", JSON.stringify(reservations));

  // Show success message with details
  let successDiv = document.getElementById("successMessage");
  successDiv.innerHTML = `
    <h3>✅ Reservation Saved!</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Guests:</strong> ${guests}</p>
    <p><strong>Order:</strong> ${menuItems.length > 0 ? menuItems.join(", ") : "No items selected"}</p>
    <button id="editBtn">✏️ Edit Reservation</button>
  `;
  successDiv.classList.remove("hidden");

  // Reset form
  document.getElementById("reservationForm").reset();

  // Attach Edit button event
  document.getElementById("editBtn").addEventListener("click", function() {
    let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    let res = reservations[reservations.length - 1];

    document.getElementById("name").value = res.name;
    document.getElementById("guests").value = res.guests;

    document.querySelectorAll('input[name="menu"]').forEach(item => {
      item.checked = res.menu.includes(item.value);
    });

    lastReservationIndex = reservations.length - 1;
    successDiv.classList.add("hidden");
  });

  // Refresh reservations list
  loadMyReservations();
});

// Function to load all reservations for the user page
function loadMyReservations() {
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  let myDiv = document.getElementById("myReservations");
  myDiv.innerHTML = "";

  if (reservations.length === 0) {
    myDiv.innerHTML = "<p>No reservations yet.</p>";
    return;
  }

  reservations.forEach((res, index) => {
    let item = document.createElement("div");
    item.classList.add("reservation-item");
    item.innerHTML = `
      <p><strong>${index + 1}. ${res.name}</strong> - ${res.guests} guests</p>
      <p>Order: ${res.menu.length > 0 ? res.menu.join(", ") : "No items selected"}</p>
      <button onclick="deleteMyReservation(${index})">🗑️ Delete</button>
      <hr>
    `;
    myDiv.appendChild(item);
  });
}

// Function to delete a reservation
function deleteMyReservation(index) {
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  reservations.splice(index, 1); // remove one item
  localStorage.setItem("reservations", JSON.stringify(reservations));
  loadMyReservations(); // refresh the list
}

window.onload = loadMyReservations;