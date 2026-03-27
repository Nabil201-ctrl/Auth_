import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const saltRounds = 10;

async function hash(pass) {
    return new Promise((resolve, reject) => {
        bcrypt.genSalt(saltRounds, (err, salt) => {
            if (err) reject(err);
            bcrypt.hash(pass, salt, (err, hashedPassword) => {
                if (err) reject(err);
                resolve(hashedPassword);
            });
        });
    });
}

async function compare(pass, plaintextPass) {
    return new Promise((resolve, reject) => {
        bcrypt.compare(plaintextPass, pass, (err, result) => {
            if (err) reject(err);
            resolve(result);
        });
    });
}

export { hash, compare };