# Invoice API

Back end of an invoice generator, built with Node.js, Express, MongoDB and Mongoose.

## Features
- Create, view, update and delete invoices
- Total is calculated automatically
- An invoice must have at least one item

## Setup
1. Install packages: `npm install`
2. Create a `.env` file:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/invoice_db
```
3. Start the server: `node server.js`

## API Routes
| Method | URL | Action |
|--------|-----|--------|
| POST | /api/invoices | Create an invoice |
| GET | /api/invoices | Get all invoices |
| GET | /api/invoices/:id | Get one invoice |
| PUT | /api/invoices/:id | Update an invoice |
| DELETE | /api/invoices/:id | Delete an invoice |