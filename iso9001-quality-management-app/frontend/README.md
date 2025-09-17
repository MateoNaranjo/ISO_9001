# ISO 9001 Quality Management Application - Frontend

This is the frontend part of the ISO 9001 Quality Management application built with React. It provides a user interface for managing quality records and visualizing quality metrics.

## Getting Started

To get started with the frontend application, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd iso9001-quality-management-app/frontend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm start
   ```

   This will start the development server and open the application in your default web browser.

## Folder Structure

- `src/`: Contains the source code for the application.
  - `App.jsx`: Main component that sets up routing.
  - `components/`: Contains reusable components.
    - `QualityDashboard.jsx`: Displays quality metrics and visualizations.
  - `pages/`: Contains page components.
    - `QualityPage.jsx`: Interface for managing quality records.
  - `services/`: Contains API service files.
    - `api.js`: Configured Axios instance for API calls.
  - `utils/`: Contains utility functions.
    - `formatter.js`: Functions for formatting data.

## API Integration

The frontend communicates with the backend API to fetch and manage quality records. Ensure that the backend server is running and accessible.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.