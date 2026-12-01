// 1. Import jsonwebtoken to verify JWT tokens
import jwt from "jsonwebtoken";

// 2. Create middleware to protect routes
const authMiddleware = (req, res, next) => {

  // 2.1 Get the Authorization header from the request
  const authHeader = req.headers.authorization;

  // 2.2 Check whether the token is available
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required. Please provide a token.",
    });
  }

  // 2.3 Extract the token from the Authorization header
  const token = authHeader.split(" ")[1];

  try {
    // 2.4 Verify the token using the JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 2.5 Attach the decoded user information to the request
    req.user = decoded;

    // 2.6 Continue to the next middleware or route
    next();

  } catch (error) {
    // 2.7 Reject invalid or expired tokens
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
};

// 3. Export the middleware
export default authMiddleware;