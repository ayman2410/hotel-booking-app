// Show logged-in user's name
const currentUser = localStorage.getItem("currentUser"); // FIXED: removed JSON.parse
const welcomeUser = document.getElementById("welcomeUser");

if (!currentUser) {
  alert("Please log in first!");
  window.location.href = "index.html";
} else {
  welcomeUser.textContent = currentUser;
}

const roomForm = document.getElementById("roomForm");
const roomTable = document.getElementById("roomTable").querySelector("tbody");
const logoutBtn = document.getElementById("logoutBtn");

let rooms = JSON.parse(localStorage.getItem("rooms")) || [];
let editIndex = -1;

// Render all rooms in table
function renderRooms() {
  roomTable.innerHTML = "";
  rooms.forEach((room, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${room.roomType}</td>
      <td>$${room.rate}</td>
      <td>${room.capacity} guests</td>
      <td>${room.age}+</td>
      <td><span class="badge ${room.availability.toLowerCase()}">${room.availability}</span></td>
      <td>
        <button onclick="editRoom(${index})" class="btn-edit">Edit</button>
        <button onclick="deleteRoom(${index})" class="btn-delete">Delete</button>
      </td>
    `;
    roomTable.appendChild(row);
  });
}

// Add or Update Room
roomForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const roomType = document.getElementById("roomType").value;
  const rate = document.getElementById("rate").value;
  const capacity = document.getElementById("capacity").value;
  const age = document.getElementById("age").value;
  const availability = document.getElementById("availability").value;

  if (editIndex === -1) {
    rooms.push({ roomType, rate, capacity, age, availability });
    alert("✅ Room added successfully!");
  } else {
    rooms[editIndex] = { roomType, rate, capacity, age, availability };
    alert("✅ Room updated successfully!");
    editIndex = -1;
  }

  localStorage.setItem("rooms", JSON.stringify(rooms));
  roomForm.reset();
  renderRooms();
});

// Edit room
function editRoom(index) {
  const room = rooms[index];
  document.getElementById("roomType").value = room.roomType;
  document.getElementById("rate").value = room.rate;
  document.getElementById("capacity").value = room.capacity;
  document.getElementById("age").value = room.age;
  document.getElementById("availability").value = room.availability;
  editIndex = index;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete room
function deleteRoom(index) {
  if (confirm("⚠️ Are you sure you want to delete this room?")) {
    rooms.splice(index, 1);
    localStorage.setItem("rooms", JSON.stringify(rooms));
    alert("✅ Room deleted successfully!");
    renderRooms();
  }
}

// Logout
logoutBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  }
});

// Initial render
renderRooms();
