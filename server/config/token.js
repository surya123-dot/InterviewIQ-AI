import jwt from "jsonwebtoken";

const getToken = (userId) => {
    console.log("JWT_SECRET loaded:", !!process.env.JWT_SECRET);

    const token = jwt.sign(
        { userId },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return token;
};

export default getToken;