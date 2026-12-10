
// REGISTRATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        // Validate empty fields

        if (!name || !email || !password || !confirmPassword) {
            message.textContent = "Please fill all the fields!";
            message.className = "error";
            console.log("Registration failed: Empty fields");
            return;
        }

        // Validate email

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            message.textContent = "Please enter a valid email!";
            message.className = "error";
            console.log("Registration failed: Invalid email");
            return;
        }

        // Validate password length

        if (password.length < 6) {
            message.textContent = "Password must contain at least 6 characters!";
            message.className = "error";
            console.log("Registration failed: Weak password");
            return;
        }

        // Check password matching

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.className = "error";
            console.log("Registration failed: Password mismatch");
            return;
        }

        // Check existing registration

        if (localStorage.getItem("registeredUser")) {
            message.textContent = "An account is already registered in this browser!";
            message.className = "error";
            console.log("Registration failed: User already registered");
            return;
        }

        // Create user object

        const user = {
            name: name,
            email: email,
            password: password
        };

        // Store user details

        localStorage.setItem("registeredUser", JSON.stringify(user));

        console.log("Registration successful!");
        console.log("Registered user:", {
            name: user.name,
            email: user.email
        });

        message.textContent = "Registration successful! Redirecting to Login...";
        message.className = "success";

        // Redirect to login page

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1500);

    });

}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        if (!email || !password) {
            message.textContent = "Please enter email and password!";
            message.className = "error";
            console.log("Login failed: Empty fields");
            return;
        }

        // Retrieve registered user

        const storedUser = localStorage.getItem("registeredUser");

        if (!storedUser) {
            message.textContent = "No registered user found. Please register first!";
            message.className = "error";
            console.log("Login failed: User not registered");
            return;
        }

        // Convert JSON string into object

        const user = JSON.parse(storedUser);

        // Validate credentials

        if (email === user.email && password === user.password) {

            // Create login session

            localStorage.setItem("loggedInUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            console.log("Login successful!");
            console.log("Logged-in user:", {
                name: user.name,
                email: user.email
            });

            message.textContent = "Login successful! Redirecting...";
            message.className = "success";

            setTimeout(function() {
                window.location.href = "home.html";
            }, 1000);

        } else {

            message.textContent = "Invalid email or password!";
            message.className = "error";

            console.log("Login failed: Incorrect credentials");

        }

    });

}


// HOME PAGE PROTECTION

if (window.location.pathname.endsWith("home.html")) {

    const loggedInUser = localStorage.getItem("loggedInUser");

    // Prevent direct access

    if (!loggedInUser) {

        alert("Please login first!");

        window.location.replace("login.html");

    } else {

        const user = JSON.parse(loggedInUser);

        document.getElementById("welcomeMessage").textContent =
            "Welcome, " + user.name + "!";

        document.getElementById("userDetails").textContent =
            "Name: " + user.name + " | Email: " + user.email;

        console.log("Home page accessed successfully");
        console.log("Logged-in user details:", {
            name: user.name,
            email: user.email
        });

    }

}


// LOGOUT

const logoutButton = document.getElementById("logoutBtn");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        // Clear login session only

        localStorage.removeItem("loggedInUser");

        console.log("User logged out successfully!");

        alert("You have been logged out!");

        window.location.replace("login.html");

    });

}


