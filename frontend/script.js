document.addEventListener("DOMContentLoaded", function () {
  document
    .getElementById("saveUserButton")
    .addEventListener("click", createUser);

  // Handle update buttons through event delegation
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("updateButton")) {
      const userId = e.target.getAttribute("data-id");
      openUpdateUser(userId);
    }
  });

  // Add event listener to delete buttons
  document
    .getElementById("userTableBody")
    .addEventListener("click", async function (e) {
      if (e.target && e.target.classList.contains("btn-danger")) {
        const row = e.target.closest("tr");
        const userId = e.target.getAttribute("data-id");
        confirmDelete(userId);
      }
    });

  async function createUser() {
    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    const userID = document
      .getElementById("saveUserButton")
      .getAttribute("data-id");

    const userData = { name, email };

    let url = "http://127.0.0.1:8000/users";
    let method = "POST";

    if (userID) {
      url += `/${userID}`;
      method = "PUT";
    }

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      $("#userModal").modal("hide");
      document.getElementById("userName").value = "";
      document.getElementById("userEmail").value = "";

      const success = document.getElementById("successLable");
      success.innerHTML = "User saved successfully!";
      success.style.display = "block";

      setTimeout(() => (success.style.display = "none"), 5000);

      fetchData();
    } catch (error) {
      const errorMessage = document.getElementById("errorMessage");
      errorMessage.innerHTML = error.message;
      errorMessage.style.display = "block";
    } finally {
      document.getElementById("saveUserButton").removeAttribute("data-id");
    }
  }

  async function fetchData() {
    try {
      const response = await fetch("http://127.0.0.1:8000/users");
      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      const tableBody = document.getElementById("userTableBody");
      tableBody.innerHTML = "";

      data.forEach((user) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>
            <button class="btn btn-sm btn-primary updateButton" data-id="${user.id}">
              Update
            </button>
            <button class="btn btn-sm btn-danger" data-id="${user.id}">Delete</button>
          </td>
        `;
        tableBody.appendChild(row);
      });
    } catch (error) {
      const errorLable = document.getElementById("errorLable");
      errorLable.innerHTML = "Error fetching data. Please try again later.";
      errorLable.style.display = "block";
    }
  }

  async function openUpdateUser(userId) {
    try {
      const response = await fetch(`http://127.0.0.1:8000/users/${userId}`);
      if (!response.ok) throw new Error("Network response was not ok");

      const user = await response.json();
      document.getElementById("userName").value = user.name;
      document.getElementById("userEmail").value = user.email;

      document
        .getElementById("saveUserButton")
        .setAttribute("data-id", user.id);

      $("#userModal").modal("show");
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  }
  async function confirmDelete(userId) {
    if (confirm("Are you sure you want to delete this user?")) {
      deleteUser(userId);
    }
  }
  async function deleteUser(userId) {
    try {
      const response = await fetch(`http://127.0.0.1:8000/users/${userId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Network response was not ok");

      fetchData();
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  }
  fetchData();
});
