const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "Token required" });
  }

  try {
    console.log("auth header token received:", token);
    // support both raw token and 'Bearer <token>' formats
    const secret = process.env.JWT_SECRET || "secretkey123";
    const rawToken = typeof token === 'string' && token.startsWith('Bearer ')
      ? token.slice(7)
      : token;
    console.log('rawToken length:', rawToken.length);
    console.log('rawToken preview:', rawToken.slice(0,10));
    console.log('secret preview:', (secret && secret.length) ? secret.slice(0,6) : 'no-secret');
    const decoded = jwt.verify(rawToken, secret);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT verify error", err && err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = verifyToken;