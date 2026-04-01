const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user from the token payload (excluding password)
      req.user = await User.findById(decoded.id).select('-password');
      req.token = token; // Store token for potential re-use (e.g., when updating profile)

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Middleware to check if user has admin role
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // This assumes req.user is populated by 'protect' middleware
    if (!req.user || !req.user.roles || req.user.roles.length === 0) {
      return res.status(403).json({ message: 'Not authorized, no roles assigned' });
    }

    // In a real system, roles would be populated with actual Role documents
    // For now, we'll assume req.user.roles contains objectIds that we might need to populate or check against known admin role IDs.
    // For a simple start, we'll check for a hardcoded 'admin' role name, but this needs proper implementation later.
    const userRoles = req.user.roles.map(role => role.name); // Assuming 'roles' are populated to contain 'name'

    const hasRequiredRole = userRoles.some(role => roles.includes(role));

    if (!hasRequiredRole) {
      return res.status(403).json({ message: 'Not authorized to access this route, insufficient role' });
    }
    next();
  };
};

module.exports = { protect, authorizeRoles };
