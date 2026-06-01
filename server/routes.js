const express = require('express');
const bcrypt = require('bcryptjs');
const { generateToken } = require('./auth');

const router = express.Router();

const users = [];

// Registration Route
router.post('/register', async (req, res) => {
    try {
        const { name, email, contact, gender, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "Please fill in all required fields." });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match." });
        }

        const userExists = users.find(u => u.email === email);
        if (userExists) {
            return res.status(400).json({ message: "User already exists with this email." });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            id: Date.now(),
            name,
            email,
            contact,
            gender,
            password: hashedPassword
        };

        users.push(newUser);
        
        console.log("Registered Users:", users); 

        res.status(201).json({ message: "User registered successfully! You can now log in." });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during registration." });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password." });
        }

        const token = generateToken(user);

        res.status(200).json({
            message: "Logged in successfully!",
            token: token,
            user: { name: user.name, email: user.email }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during login." });
    }
});

module.exports = router;
