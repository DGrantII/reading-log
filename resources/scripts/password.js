// Function to enter the username and password
function enterPassword() {
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem($("#username").val()));
    } catch (e) {
        errorMessage(e);
    }
    if (user == null) {
        alert("Incorrect username and/or password. Please try again");
    } else {
        let hashcode = hashPassword($("#password").val());
        if (hashcode == user.Password) {
            sessionStorage.setItem("loggedIn", $("#username").val());
            $("#btnLogin").attr("href", "./menu.html").button();
        } else {
            alert("Incorrect username and/or password. Please try again");
        }
    }
}

// Function to get the username and password from local storage
function getPassword() {
    if (typeof Storage == undefined) {
        alert("Your browser does not support HTML5 web storage. Please update your browser.");
    } else if (localStorage.getItem('user') != null) {
        credentials = {
            username: JSON.parse(localStorage.getItem("user")).Username,
            password: JSON.parse(localStorage.getItem("user")).Password,
        };
        return credentials;
    } else {
        return { username: undefined, password: undefined }
    }
}