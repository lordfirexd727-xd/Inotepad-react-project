const jwt = require("jsonwebtoken");

const Jwt_Secret = process.env.JWT_SECRET || "your_jwt_secret_key";

const fetchuser = (req, res, next) => {
  const token = req.header("auth-token");

  if (!token) {
    return res.status(401).json({
      error: "Please authenticate using a valid token",
    });
  }

  try {
    const data = jwt.verify(token, Jwt_Secret);
    req.user = data.user || data;
    next();
  } catch (error) {
    console.error("JWT verify error:", error.message);
    return res.status(401).json({
      error: "Please authenticate using a valid token",
    });
  }
};

module.exports = fetchuser;