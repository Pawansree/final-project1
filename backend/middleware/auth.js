import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        req.body.userId = "GUEST_USER"; // Dummy ID for non-logged in users
        return next(); 
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next(); 
    } catch (error) {
        console.log("Auth Error:", error);
        req.body.userId = "GUEST_USER";
        next();
    }
}

export default authMiddleware;