const express = require('express');
const { getUserProfile, updateUserProfile, getAllUsers } = require('../controllers/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all user routes (authentication required)
router.use(protect);

router.route('/profile')
  .get(getUserProfile)
  .put(updateUserProfile);

// Example of an admin-only route (requires 'admin' role)
// Note: This 'authorizeRoles' needs to be properly implemented with populated roles in `authMiddleware`
// router.get('/', authorizeRoles('admin'), getAllUsers); // Uncomment after implementing role population in protect middleware
router.get('/', getAllUsers); // For now, just protect with authentication

module.exports = router;
