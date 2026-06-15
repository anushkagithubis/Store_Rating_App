const router = require('express').Router();
const { getOwnerDashboard } = require('../controllers/ownerController');
const { authenticate, authorizeRoles } = require('../middleware/auth');

router.get('/dashboard', authenticate, authorizeRoles('store_owner'), getOwnerDashboard);

module.exports = router;
