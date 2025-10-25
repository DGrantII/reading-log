// Function to display user information
function showUserInfo() {
    let user = null;
    try {
        let username = sessionStorage.getItem("loggedIn");
        user = JSON.parse(localStorage.getItem(username));
    } catch (e) {
        errorMessage(e);
    }
    if (user != null) {
        let birthday = new Date(user.Birthday);
        let age = Math.floor((Date.now() - birthday) / 31557600000);
        $("#divUserSection").append("Name: " + user.FirstName + " " + user.LastName + "<br />Age: " + age);
    }
}

// Function to display the entries
function listEntries() {
    let entries = null;
    try {
        let username = sessionStorage.getItem("loggedIn");
        let data = JSON.parse(localStorage.getItem(username));
        entries = data.Entries;
    } catch (e) {
        errorMessage(e);
    }
    if (entries != null && entries.length != 0) {
        entries.sort(compareDates);

        // Initializing the list
        index = 0;
        entries.forEach(entry => {
            $('#lstReadingLogs').append(`
                <li class='listHeading'><strong>${entry.Date}</strong>
                     <a data-inline="true"
                        data-mini="true"
                        data-role="button"
                        href="#"
                        onclick="deleteEntry(${index})"
                        data-icon="delete"
                        data-iconpos="notext"></a>
                    <ul>
                        <li>Scripture: ${entry.Scripture}</li>
                        <li>Hours: ${entry.Hours}</li>
                        <li>Setting: ${entry.Setting}</li>
                    </ul>
                </li>
            `);
            index++;
        });
        $('#lstReadingLogs [data-role="button"]').button();
    } else {
        $('#lstReadingLogs').html("No Records Found");
    }
}

// Function to delete an entry
function deleteEntry(index) {
    if (confirm("Are you sure you want to delete this entry?")) {
        try {
            $('#lstReadingLogs').html("");
            let username = sessionStorage.getItem("loggedIn");
            let data = JSON.parse(localStorage.getItem(username));
            let entries = data.Entries;
            entries.sort(compareDates);
            entries.splice(index, 1);
            data.Entries = entries;
            localStorage.setItem(username, JSON.stringify(data));
        } catch (e) {
            errorMessage(e);
        }
        listEntries();
    }
}

// Function to delete all the entries
function deleteAll() {
    if (confirm("Are you sure you want to delete all the entries?")) {
        try {
            $('#lstReadingLogs').html("");
            let username = sessionStorage.getItem("loggedIn");
            let data = JSON.parse(localStorage.getItem(username));
            data.Entries = [];
            localStorage.setItem(username, JSON.stringify(data));
        } catch (e) {
            errorMessage(e);
        }
        listEntries();
    }
}