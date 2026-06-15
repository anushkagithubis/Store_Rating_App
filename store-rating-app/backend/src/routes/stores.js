const router = require('express').Router();
const { listStores, submitRating } = require('../controllers/storeController');
const { authenticate, authorizeRoles } = require('../middleware/auth');
const { ratingValidation } = require('../middleware/validators');

router.get('/', authenticate, listStores);
router.post('/rate', authenticate, authorizeRoles('user'), ratingValidation, submitRating);

module.exports = router;
