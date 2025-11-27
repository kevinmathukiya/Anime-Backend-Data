# Anime Backend Data

This project is a backend API for managing anime data, built with Node.js and Express.

## Features
- CRUD operations for anime entries
- Image upload support (Cloudinary)
- MongoDB integration

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB

### Installation
1. Clone the repository:
   ```powershell
   git clone <repo-url>
   cd anime-backendData
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create a `.env` file in the root directory (see `.env` example in repo).

### Running the Server
```powershell
npm start
```

The server will run on the port specified in your `.env` file (default: 3000).

## Project Structure
- `controllers/` - Route handlers
- `middlewares/` - Custom middleware (e.g., file uploads)
- `models/` - Mongoose models
- `routes/` - Express route definitions
- `utils/` - Utility modules (e.g., Cloudinary config)

## License
MIT
