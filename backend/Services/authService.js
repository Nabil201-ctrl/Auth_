import { v4 as uuidv4 } from 'uuid';
import { hash } from '../utils/encrypt.js';

const Database = [];

async function CreateNewUser(email, pass) {
    if (!email || !pass) {
        return {
            message: "No data inputted",
            statusCode: 400
        };
    }

    const check = Database.find((u) => u.email === email);

    if (!check) {
        const hashedPassword = await hash(pass);
        const user = {
            id: uuidv4(),
            email: email,
            pass: hashedPassword
        };
        Database.push(user);
        return {
            message: "User created successfully",
            statusCode: 201
        };
    } else {
        return {
            message: "User already exists",
            statusCode: 409
        };
    }
}

async function LoginUser(email, pass){
    if (!email || !pass) {
        return res.status(400).json({ message: 'No data inputted' });
    }
    try {

        const user = authService.Database?.find(u => u.email === email);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const isMatch = await compare(user.pass, pass);
        if (isMatch) {
            return res.status(200).json({ message: 'Login successful' });
        } else {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

export default {
    CreateNewUser,
    LoginUser
};