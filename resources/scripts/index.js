// Function to logout user
function logout() {
    if (confirm("Are you sure you want to log out?")) {
        sessionStorage.clear();
        $("#btnLogout").attr("href", "./index.html").button();
    }
}

// Function to check the login status
function checkLogin() {
    if (sessionStorage.length == 0) {
        $("#btnAboutMenu").attr("href", "./index.html").button();
    } else {
        $("#btnAboutMenu").attr("href", "./menu.html").button();
    }
}

// Function to hash the password
function hashPassword(password) {
    let hash = 0;
    if (password.length == 0) return hash;

    for (let i = 0; i < password.length; i++) {
        char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }

    return hash;
}

// Function for error constant for google and non-google browsers
function errorMessage(e) {
    // Google browsers with different error constant
    if (navigator.userAgentData) {
        if (navigator.userAgentData.brands.some(b => b.brand === "Google Chrome")) {
            if (e == DOMException.QUOTA_EXCEEDED_ERR) {
                alert("Error: Local storage limit exceeded");
            }
        }
    } else if (e == QUOTA_EXCEEDED_ERR) {
        alert("Error saving to local storage");
    }
    console.log(e);
}

// Function to get the current date
function getCurrentDate() {
    let d = new Date();
    let month = d.getMonth() + 1;
    let day = d.getDate();
    let year = d.getFullYear();
    let currentDate = year + "/" +
        (('' + month).length < 2 ? '0' : '') + month + "/" +
        (('' + day).length < 2 ? '0' : '') + day;
    return currentDate;
}

// Function to compare dates
function compareDates(a, b) {
    let dateA = new Date(a.Date);
    let dateB = new Date(b.Date);
    if (dateA > dateB) {
        return 1;
    } else {
        return -1;
    }
}

// Function to resize the canvas
function resizeCanvas(canvasID) {
    if ($(window).width() < 700) {
        $(canvasID).attr('width', $(window).width() - 50)
        $(canvasID).attr('height', $(window).width() - 50)
    }
}