// --- Shared Functions ---
function getBookings() {
  return JSON.parse(localStorage.getItem("bookings") || "[]");
}

function saveBookings(bookings) {
  localStorage.setItem("bookings", JSON.stringify(bookings));
}

// --- Booking Form Logic ---
const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const date = document.getElementById("date").value;
    const startTime = document.getElementById("startTime").value;
    const endTime = document.getElementById("endTime").value;
    const room = document.getElementById("room").value;

    let bookings = getBookings();

    // Check availability
    const conflict = bookings.some(
      (b) =>
        b.date === date &&
        b.room === room &&
        ((startTime >= b.startTime && startTime < b.endTime) ||
          (endTime > b.startTime && endTime <= b.endTime) ||
          (startTime <= b.startTime && endTime >= b.endTime))
    );

    const message = document.getElementById("message");

    if (conflict) {
      message.textContent = "Room is already booked for this time!";
      message.style.color = "red";
      return;
    }

    bookings.push({ name, course, date, startTime, endTime, room });
    saveBookings(bookings);

    message.textContent = "Room booked successfully!";
    message.style.color = "green";
    bookingForm.reset();
  });
}

// --- Admin Dashboard Logic ---
const bookingTableBody = document.querySelector("#bookingTable tbody");
if (bookingTableBody) {
  function renderBookings() {
    let bookings = getBookings();
    bookingTableBody.innerHTML = "";
    bookings.forEach((b, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td>${b.name}</td>
                <td>${b.course}</td>
                <td>${b.date}</td>
                <td>${b.startTime}</td>
                <td>${b.endTime}</td>
                <td>${b.room}</td>
                <td><button onclick="deleteBooking(${index})">Delete</button></td>
            `;
      bookingTableBody.appendChild(row);
    });
  }

  window.deleteBooking = function (index) {
    let bookings = getBookings();
    bookings.splice(index, 1);
    saveBookings(bookings);
    renderBookings();
  };

  renderBookings();
}
