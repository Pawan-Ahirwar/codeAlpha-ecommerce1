const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
   
    const token = req.cookies.token;
    
    if (!token) {
        return res.status(401).json({ message: "Access Denied. Please login first." });
    }

    try {
        
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        
        
        req.user = verified; 
        next(); 
    } catch (error) {
        res.status(400).json({ message: "Invalid or Expired Token" });
    }
};

module.exports = verifyToken;