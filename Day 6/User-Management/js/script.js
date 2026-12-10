
// Getting HTML elements
const usersContainer = document.getElementById("usersContainer");
const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortSelect = document.getElementById("sortSelect");

const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
const emptyMessage = document.getElementById("emptyMessage");

const totalUsers = document.getElementById("totalUsers");
const maleUsers = document.getElementById("maleUsers");
const femaleUsers = document.getElementById("femaleUsers");
const totalDepartments = document.getElementById("totalDepartments");

const departmentStats = document.getElementById("departmentStats");
const resultCount = document.getElementById("resultCount");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const refreshBtn = document.getElementById("refreshBtn");

const userModal = document.getElementById("userModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

// API settings
const API_URL = "https://dummyjson.com/users";
const USERS_PER_PAGE = 10;

// Variables
let allUsers = [];
let currentPage = 1;

// Fetch one page from the API
async function fetchUsersPage(skip) {
    const response = await fetch(
        `${API_URL}?limit=${USERS_PER_PAGE}&skip=${skip}`
    );

    if (!response.ok) {
        throw new Error("Unable to fetch users from the API.");
    }

    return await response.json();
}

// Fetch all users in batches of 10
async function fetchAllUsers() {
    try {
        loadingMessage.style.display = "block";
        loadingMessage.textContent = "Loading users...";
        errorMessage.style.display = "none";
        emptyMessage.style.display = "none";
        usersContainer.innerHTML = "";

        // First API request
        const firstData = await fetchUsersPage(0);

        allUsers = firstData.users || [];

        // Get remaining users in batches
        let skip = USERS_PER_PAGE;

        while (skip < firstData.total) {
            const data = await fetchUsersPage(skip);

            if (!data.users || data.users.length === 0) {
                break;
            }

            allUsers = allUsers.concat(data.users);
            skip += USERS_PER_PAGE;
        }

        currentPage = 1;

        loadingMessage.style.display = "none";

        updateDashboard();
        displayUsers();

    } catch (error) {
        loadingMessage.style.display = "none";
        errorMessage.textContent =
            "Something went wrong. Please check your internet connection and try again.";
        errorMessage.style.display = "block";

        console.error("Fetch Error:", error);
    }
}

// Update dashboard statistics
function updateDashboard() {
    const maleCount = allUsers.filter(
        user => user.gender.toLowerCase() === "male"
    ).length;

    const femaleCount = allUsers.filter(
        user => user.gender.toLowerCase() === "female"
    ).length;

    const departments = {};

    allUsers.forEach(user => {
        const department = user.company.department;

        departments[department] = (departments[department] || 0) + 1;
    });

    totalUsers.textContent = allUsers.length;
    maleUsers.textContent = maleCount;
    femaleUsers.textContent = femaleCount;
    totalDepartments.textContent = Object.keys(departments).length;

    // Display department names in the filter
    departmentFilter.innerHTML = '<option value="all">All Departments</option>';

    Object.keys(departments).sort().forEach(department => {
        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });

    // Display department-wise count
    departmentStats.innerHTML = "";

    Object.entries(departments).forEach(([department, count]) => {
        const item = document.createElement("div");

        item.className = "department-item";
        item.textContent = `${department}: ${count} users`;

        departmentStats.appendChild(item);
    });
}

// Search, filter and sort users
function getFilteredUsers() {
    let filteredUsers = [...allUsers];

    // Search by first name or last name
    const searchText = searchInput.value.trim().toLowerCase();

    if (searchText !== "") {
        filteredUsers = filteredUsers.filter(user =>
            user.firstName.toLowerCase().includes(searchText) ||
            user.lastName.toLowerCase().includes(searchText)
        );
    }

    // Gender filter
    const selectedGender = genderFilter.value;

    if (selectedGender !== "all") {
        filteredUsers = filteredUsers.filter(user =>
            user.gender.toLowerCase() === selectedGender
        );
    }

    // Age filter
    const selectedAge = ageFilter.value;

    if (selectedAge === "above") {
        filteredUsers = filteredUsers.filter(user => user.age > 30);
    } else if (selectedAge === "below") {
        filteredUsers = filteredUsers.filter(user => user.age < 30);
    }

    // Department filter
    const selectedDepartment = departmentFilter.value;

    if (selectedDepartment !== "all") {
        filteredUsers = filteredUsers.filter(user =>
            user.company.department === selectedDepartment
        );
    }

    // Sorting
    const sortValue = sortSelect.value;

    if (sortValue === "name-asc") {
        filteredUsers.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );
    } else if (sortValue === "name-desc") {
        filteredUsers.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );
    } else if (sortValue === "age-asc") {
        filteredUsers.sort((a, b) => a.age - b.age);
    } else if (sortValue === "age-desc") {
        filteredUsers.sort((a, b) => b.age - a.age);
    }

    return filteredUsers;
}

// Display users on the webpage
function displayUsers() {
    usersContainer.innerHTML = "";
    emptyMessage.style.display = "none";

    const filteredUsers = getFilteredUsers();

    const totalPages = Math.ceil(
        filteredUsers.length / USERS_PER_PAGE
    );

    // Keep current page valid after filtering
    if (totalPages === 0) {
        currentPage = 1;
    } else if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    // Find users for the current page
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;

    const currentUsers = filteredUsers.slice(
        startIndex,
        startIndex + USERS_PER_PAGE
    );

    resultCount.textContent = `${filteredUsers.length} users found`;

    if (currentUsers.length === 0) {
        emptyMessage.style.display = "block";
    }

    // Create a card for each user
    currentUsers.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        const image = document.createElement("img");
        image.className = "user-image";
        image.src = user.image;
        image.alt = `${user.firstName} ${user.lastName}`;

        const name = document.createElement("h3");
        name.textContent = `${user.firstName} ${user.lastName}`;

        const id = document.createElement("p");
        id.textContent = `User ID: ${user.id}`;

        const age = document.createElement("p");
        age.textContent = `Age: ${user.age}`;

        const gender = document.createElement("span");
        gender.className = "gender-tag";
        gender.textContent = user.gender;

        const email = document.createElement("p");
        email.textContent = `Email: ${user.email}`;

        const phone = document.createElement("p");
        phone.textContent = `Phone: ${user.phone}`;

        const department = document.createElement("p");
        department.textContent = `Department: ${user.company.department}`;

        const address = document.createElement("p");
        address.textContent =
            `Address: ${user.address.address}, ${user.address.city}`;

        const company = document.createElement("p");
        company.textContent = `Company: ${user.company.name}`;

        const viewButton = document.createElement("button");
        viewButton.className = "view-btn";
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", () => {
            showUserDetails(user);
        });

        card.append(
            image,
            name,
            id,
            age,
            gender,
            email,
            phone,
            address,
            company,
            department,
            viewButton
        );

        usersContainer.appendChild(card);
    });

    // Update pagination
    pageNumber.textContent =
        `Page ${currentPage} of ${Math.max(totalPages, 1)}`;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled =
        totalPages === 0 || currentPage === totalPages;
}

// Display complete user details in modal
function showUserDetails(user) {
    modalBody.innerHTML = "";

    const image = document.createElement("img");
    image.src = user.image;
    image.alt = `${user.firstName} ${user.lastName}`;

    const heading = document.createElement("h2");
    heading.textContent = `${user.firstName} ${user.lastName}`;

    const details = [
        `User ID: ${user.id}`,
        `Age: ${user.age}`,
        `Gender: ${user.gender}`,
        `Email: ${user.email}`,
        `Phone: ${user.phone}`,
        `Address: ${user.address.address}, ${user.address.city}, ${user.address.state}, ${user.address.postalCode}, ${user.address.country}`,
        `Company: ${user.company.name}`,
        `Department: ${user.company.department}`,
        `Job Title: ${user.company.title}`,
        `University: ${user.university}`,
        `Blood Group: ${user.bloodGroup}`
    ];

    modalBody.append(image, heading);

    details.forEach(detail => {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail;

        modalBody.appendChild(paragraph);
    });

    userModal.style.display = "flex";
}

// Close modal
closeModal.addEventListener("click", () => {
    userModal.style.display = "none";
});

// Close modal when clicking outside
userModal.addEventListener("click", event => {
    if (event.target === userModal) {
        userModal.style.display = "none";
    }
});

// Search event
searchInput.addEventListener("input", () => {
    currentPage = 1;
    displayUsers();
});

// Filter events
genderFilter.addEventListener("change", () => {
    currentPage = 1;
    displayUsers();
});

ageFilter.addEventListener("change", () => {
    currentPage = 1;
    displayUsers();
});

departmentFilter.addEventListener("change", () => {
    currentPage = 1;
    displayUsers();
});

// Sorting event
sortSelect.addEventListener("change", () => {
    currentPage = 1;
    displayUsers();
});

// Previous page
prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        displayUsers();
    }
});

// Next page
nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(
        getFilteredUsers().length / USERS_PER_PAGE
    );

    if (currentPage < totalPages) {
        currentPage++;
        displayUsers();
    }
});

// Refresh button
refreshBtn.addEventListener("click", () => {
    searchInput.value = "";
    genderFilter.value = "all";
    ageFilter.value = "all";
    departmentFilter.value = "all";
    sortSelect.value = "default";

    fetchAllUsers();
});

// Fetch users when the page loads
fetchAllUsers();
