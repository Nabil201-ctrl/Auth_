import express from 'express';
import AuthController from './Controller/AuthController.js';
import cors from "cors"

const app = express();


// Middleware
app.use(express.json());
app.use(cors({
    origin: [
        'http://127.0.0.1:5500',
        'http://localhost:5500'
    ],
    credentials: true
}));

// Routes
app.use(AuthController);

app.listen(3000, () => {
    console.log("Connected to Server at port 3000");
});