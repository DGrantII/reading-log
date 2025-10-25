// Function to check the user form
function checkUserForm() {
    const status = { validFields: false, passwordConfirm: false };

    if ($("#txtPassword").val() == $("#txtPasswordConfirm").val()) {
        status.passwordConfirm = true;
    }

    const currentDate = getCurrentDate()
    if (($("#txtFirstName").val() != "") &&
        ($("#txtLastName").val() != "") &&
        ($("#datBirthday").val() != "") &&
        ($("#datBirthday").val() <= currentDate) &&
        ($("#txtUsername").val() != "") &&
        ($("#txtPassword").val() != "") &&
        ($("#txtPasswordConfirm").val() != "")) {
        status.validFields = true;
    }
    return status;
}

// Function to submit the user data
function submitUserForm() {
    validation = checkUserForm();
    if (validation.passwordConfirm == false) {
        alert("Error: Password fields must match");
    } else if (validation.validFields == false) {
        alert("Error: Field(s) were left blank or had an improper value");
    } else {
        let username = $("#txtUsername").val();
        let user = {
            "FirstName": $("#txtFirstName").val(),
            "LastName": $("#txtLastName").val(),
            "Birthday": $("#datBirthday").val(),
            "Password": hashPassword($("#txtPassword").val()),
            "Entries": [],
        }

        try {
            localStorage.setItem(`${username}`, JSON.stringify(user));
            alert("New User Saved");
            $("#btnUser").attr("href", "./index.html").button();
        } catch (e) {
            errorMessage(e);
        }
    }
}

// Function to fill the edit user form
function fillUserForm() {
    let user = null;
    try {
        username = sessionStorage.getItem("loggedIn");
        user = JSON.parse(localStorage.getItem(username));
    } catch (e) {
        errorMessage(e);
    }

    if (user != null) {
        $("#txtFirstName").val(user.FirstName);
        $("#txtLastName").val(user.LastName);
        $("#datBirthday").val(user.Birthday);
        $("#txtUsername").val(username);
    }
}

// Function to delete the user
function deleteUser() {
    if (confirm("Are you sure? Deleting this user will delete all it's data")) {
        try {
            username = sessionStorage.getItem("loggedIn");
            localStorage.removeItem(username);
            sessionStorage.clear();
            $("#btnDelete").attr("href", "./index.html").button();
        } catch (e) {
            errorMessage(e);
        }
    }
}

// Function to submit the edited user form
function submitEditedUserForm() {
    validation = checkUserForm();
    if (validation.passwordConfirm == false) {
        alert("Error: Password fields must match");
    } else if (validation.validFields == false) {
        alert("Error: Field(s) were left blank or had an improper value");
    } else {
        let username = $("#txtUsername").val();
        let user = JSON.parse(localStorage.getItem(username));
        user.FirstName = $("#txtFirstName").val();
        user.LastName = $("#txtLastName").val();
        user.Birthday = $("#datBirthday").val();
        user.Password = hashPassword($("#txtFirstName").val());

        try {
            localStorage.setItem(`${username}`, JSON.stringify(user));
            alert("User Updated");
            $("#btnUser").attr("href", "./menu.html").button();
        } catch (e) {
            errorMessage(e);
        }
    }
}