# Bible Study Hours Tracker

This project is a web-based application for tracking and visualizing Bible study hours across different settings. Users can log their study hours, view their progress, and analyze their study distribution using interactive charts.

## Features

- **Log Study Hours:** Users can enter hours spent in various settings: Church, Study Group, Self Study, and Other.
- **User Authentication:** Each user's data is stored separately using localStorage and sessionStorage.
- **Interactive Pie Chart:** Visualizes the distribution of study hours by category, with tooltips showing hours and percentages.
- **Responsive Design:** The chart resizes based on the device's screen size for optimal viewing.
- **Data Persistence:** Entries are saved in the browser's localStorage for persistent tracking.

## Technologies Used

- **HTML5 & CSS3**
- **JavaScript (ES6)**
- **jQuery**
- **[RGraph](https://www.rgraph.net/):** For rendering interactive charts

## Usage

1. **Log In or Register:** Access the application and log in or create a new user.
2. **Add Entries:** Use the form to add new Bible study hour entries, specifying the setting and hours.
3. **View Chart:** The dashboard displays a pie chart summarizing your study hours by category.
4. **Edit Entries:** Modify or delete existing entries as needed.

## File Structure

- `index.html` – Main dashboard and chart display
- `newEntry.html` – Form for adding new study hour entries
- `editUser.html` – User profile and settings
- `resources/scripts/chart.js` – Chart rendering and data aggregation logic
- `resources/scripts/readingLog.js` – Entry management and data handling

## Setup

No installation is required. Simply open `index.html` in a modern web browser. All data is stored locally in your browser.

## License

This project is for educational purposes.
