# Invoice Management System — Backend

A RESTful backend API for the Invoice Management System, built with Node.js, Express.js, and MongoDB. It handles user authentication and invoice management operations.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Features

- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Create new invoices
- Retrieve all invoices
- Retrieve a single invoice
- Update existing invoices
- Delete invoices
- Automatic invoice total calculation
- Paid and Unpaid invoice statuses

## Project Structure

```text
invoice-api/
├── controllers/
│   ├── authController.js
│   └── invoiceController.js
├── models/
│   ├── User.js
│   └── Invoices.js
├── routes/
│   ├── authRoutes.js
│   └── invoiceRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/sulemanahmed3264-creator/invoice-api.git
```

Navigate into the project:

```bash
cd invoice-api
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your actual configuration.

**Important:** Never upload your `.env` file to GitHub.

## Run the Server

```bash
node server.js
```

The backend runs at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Invoices

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/invoices` | Create an invoice |
| GET | `/api/invoices` | Get all invoices |
| GET | `/api/invoices/:id` | Get a single invoice |
| PUT | `/api/invoices/:id` | Update an invoice |
| DELETE | `/api/invoices/:id` | Delete an invoice |

## Author

Suleman Ahmed

## Project

Invoice Management System