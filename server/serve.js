const express = require('express');
const path = require('path');

const app = express();

// the file path to the dist directory
const pathToFrontend = path.join(__dirname, "../frontend/dist");

// generate middleware using the file path
const serveStatic = express.static(pathToFrontend);

// Register the serveStatic middleware before the remaining controllers
app.use(serveStatic);

const logRoutes = (req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${req.originalUrl} - ${time}`);
    next();
}

app.use(logRoutes);


const serveHello = (req, res, next) => {
    const { name } = req.query
    if (!name) {
        res.send({message: 'Hello stranger'})
    }
    res.send({message: `Hello ${name}`})
}

const serveBye = (req ,res, next) => {
    res.send({message: 'bye world'});
}

const serve404 = (req, res, next) => {
    res.status(404).send({ error: `Not found: ${req.originalUrl}` });
}

app.get('/api/hello', serveHello)
app.get('/api/bye', serveBye)
app.use(serve404)


















const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})