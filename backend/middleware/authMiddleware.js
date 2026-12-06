export const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // TODO: JWT verification here

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};