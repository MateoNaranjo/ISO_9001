# ISO 9001 Quality Management Backend

## Overview
This is the backend for the ISO 9001 Quality Management web application. It is built using Node.js and Express, providing a RESTful API for managing quality records.

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd iso9001-quality-management-app/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the root of the backend directory and add the necessary environment variables, such as database connection strings.

4. **Run the application**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:3000`.

## API Usage

### Endpoints

- **GET /api/quality**
  - Retrieves all quality records.

- **POST /api/quality**
  - Creates a new quality record.

- **PUT /api/quality/:id**
  - Updates an existing quality record.

- **DELETE /api/quality/:id**
  - Deletes a quality record.

## Technologies Used
- Node.js
- Express
- Sequelize (for ORM)
- dotenv (for environment variable management)

## Contributing
Feel free to submit issues or pull requests for improvements or bug fixes.