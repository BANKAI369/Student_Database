const express = require('express'); //Import EXpress framework
const bodyParser = require('body-parser'); // Import body-parser to handle JSON data
const cors = require('cors'); // Imporrt CORS for frontend-backend communication
const studentRoutes = require('./routes/studentRoutes'); // Import student routes files

const app = express(); // Create an Express application
const PORT = 3000; // Define the port number

// Middleware - used to handle requests
app.use(cors()); // Allow cross-origin requests
app.use(bodyParser.json()); // Parse JSON request bodies

// API Routes
app.use("/api/students", studentRoutes);

//start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Server is running ✅");
});
