// Function to check the entry form
function checkEntryForm() {
    const currentDate = getCurrentDate();
    if (($("#datEntryDate").val() != "") &&
        ($("#datEntryDate").val() <= currentDate) &&
        ($("#numHours").val() != "") &&
        ($("#slcSetting").val() != "Select Reading Environment")) {
        return true;
    } else {
        return false;
    }
}

// Function to save the entry
function saveEntry() {
    if (checkEntryForm()) {
        let scripture = "N/A";
        if ($("#txtScripture").val() != "") {
            scripture = $("#txtScripture").val();
        }
        let entry = {
            "Date": $("#datEntryDate").val(),
            "Scripture": scripture,
            "Hours": $("#numHours").val(),
            "Setting": $("#slcSetting").val()
        };
        try {
            let username = sessionStorage.getItem("loggedIn");
            let data = JSON.parse(localStorage.getItem(username));
            let entries = data.Entries;
            if (entries == null) {
                entries = [];
            }
            entries.push(entry);
            data.Entries = entries;
            localStorage.setItem(username, JSON.stringify(data));
            alert("Saving Information");
            $("#btnSubmitEntry").attr("href", "./readingLog.html").button();
        } catch (e) {
            errorMessage(e);
        }
    } else {
        alert("Error: Required field(s) were left blank or had improper value")
    }
}