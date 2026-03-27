import express from 'express';
const Router = express.Router();
import authService from '../Services/authService.js';

Router.post('/v1/auth', async (req, res) => {
    console.log("New Auth request");
    const { email, pass } = req.body;

    try {
        const response = await authService.CreateNewUser(email, pass);
        res.status(response.statusCode).json({ message: response.message });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});



Router.post('/v1/login', async (req, res) => {
    const { email, pass } = req.body;
    try{
        const response = await authService.LoginUser(email, pass)
        res.status(response.statusCode).json({
            message:response.message
        })

    }catch{
        res.status(500).json({message: "Internal Server Error"})
    }
});


export default Router;