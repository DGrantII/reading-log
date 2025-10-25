// Function to create the chart
function drawChart() {
    const entries = getData();
    if (entries != null && entries.length != 0) {
        const data = [0, 0, 0, 0];
        const labels = ["Church", "Study Group", "Self Study", "Other"];
        let totalHours = 0;
        entries.forEach((entry) => {
            let index = labels.indexOf(entry.Setting);
            data[index] += parseInt(entry.Hours);
            totalHours += parseInt(entry.Hours);
        });

        const percentages = data.map((value) => {
            number = (value / totalHours) * 100
            return number.toFixed(2);
        });

        new RGraph.Pie({
            id: 'chartCanvas',
            data: data,
            options: {
                percentages: percentages,
                myLabels: labels,
                marginBottom: 0,
                marginTop: 50,
                tooltips: '<b>%{property:myLabels[%{index}]}</b><br />Hours: %{value}<br />Percentage: %{property:percentages[%{index}]}%',
                tooltipsFormatted: true,
                tooltipsFormattedKeyLabels: labels,
                tooltipsFormattedUnitsPost: " hour(s)",
                tooltipsCss: {
                    fontSize: '16pt',
                    textAlign: 'left'
                },
                tooltipsEffect: 'fade',
                key: labels,
                keyPositionOffsetx: 70,
                keyPositionOffsety: -30,
                labelsIngraph: true,
                labelsIngraphBoundingFill: 'rgba(0, 0, 0, 0)',
                labelsIngraphSpecific: [
                    percentages[0] + "%",
                    percentages[1] + "%",
                    percentages[2] + "%",
                    percentages[3] + "%",
                ],
                title: 'Bible Study Distribution',
                titleBold: true,
                titleSize: 20,
            }
        }).wave();
        $("#chartCanvas").css({ "display": 'block' });
    } else {
        $("#canvasWrapper").html("<h1>No Data Found</h1>");
    }
}

// Function to get the entries
function getData() {
    let entries = null;
    try {
        let username = sessionStorage.getItem("loggedIn");
        let data = JSON.parse(localStorage.getItem(username));
        entries = data.Entries;
    } catch (e) {
        errorMessage(e);
    }
    if (entries == null || entries == undefined) {
        return undefined;
    } else {
        return entries.sort(compareDates);
    }
}