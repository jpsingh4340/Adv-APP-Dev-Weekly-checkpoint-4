const jwt = require('jsonwebtoken');

// A secret key for JWT
const SECRET_KEY = "my_super_secret_key_for_students";

// Function to generate a token when a user logs in
function generateToken(user) {
    return jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });
}

// to verify a token if a route needs to be protected
function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    
    // Check if token exists
    if (!authHeader) {
        return res.status(403).json({ message: "No token provided!" });
    }

    // Usually the header is "Bearer <token>"
    const token = authHeader.split(" ")[1];

    if (!token) {
         return res.status(403).json({ message: "No token provided!" });
    }

    // Verify token
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "Unauthorized!" });
        }
        req.user = decoded; // Save decoded info for the next step
        next(); // Proceed to the route
    });
}

module.exports = {
    generateToken,
    verifyToken
};
