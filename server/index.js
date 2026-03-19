const express = require('express');
const path = require('path');

// TODO: Import your controllers from ./controllers/petControllers.js

const {
createPet,
listPet,
getPet,
updatePet,
deletePet,
} = require ("./controllers/petControllers");




const app = express();
const PORT = 8080;


/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
const logRoutes = (req,res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next();
}
app.use(logRoutes);
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));


// TODO: Add the express.json() middleware to parse JSON request bodies.


// TODO: Serve the frontend/ folder as static assets using express.static()


/////////////////////
// Endpoints
/////////////////////

// TODO: Define RESTful endpoints for managing pets.
app.post("/api/pets", createPet);
app.get("/api/pets", listPet);
app.get("/api/pets/:id", getPet);
app.patch("/api/pets/:id", updatePet);
app.delete("/api/pets/:id", deletePet);


app.listen(PORT, () => { // start server
  console.log(`Server listening on http://localhost:${PORT}`);
});

// WRONG const port = 8080;
// WRONG app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
