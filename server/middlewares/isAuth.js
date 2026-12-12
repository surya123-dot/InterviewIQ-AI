import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
    try {
        const token = req.cookies?.token;

        console.log("Token received:", !!token);
        console.log("Token format valid:", token?.split(".").length === 3);

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized: Token missing"
            });
        }

        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = verifyToken.userId;
        next();

    } catch (error) {
        console.log("JWT Error:", error.message);

        return res.status(401).json({
            message: `Authentication error: ${error.message}`
        });
    }
};

export default isAuth;