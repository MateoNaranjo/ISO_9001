# ISO 9001 Quality Management Application

This project is a web application designed to manage quality records in accordance with ISO 9001 standards. It consists of a Node.js backend and a React frontend.

## Project Structure

```
iso9001-quality-management-app
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── controllers
│   │   │   └── qualityController.js
│   │   ├── models
│   │   │   └── qualityModel.js
│   │   ├── routes
│   │   │   └── qualityRoutes.js
│   │   └── utils
│   │       └── validator.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── App.jsx
│   │   ├── components
│   │   │   └── QualityDashboard.jsx
│   │   ├── pages
│   │   │   └── QualityPage.jsx
│   │   ├── services
│   │   │   └── api.js
│   │   └── utils
│   │       └── formatter.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   npm start
   ```

## Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend application:
   ```
   npm start
   ```

## API Documentation

The backend API provides endpoints for managing quality records. Refer to the `backend/README.md` for detailed API usage instructions.

## Additional Information

This application is built to help organizations maintain compliance with ISO 9001 standards by providing tools for tracking and managing quality records effectively.