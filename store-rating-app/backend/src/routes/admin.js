const router = require('express').Router();
const {
  getDashboardStats,
  getAllUsers,
  getUserById,
  createUser,
  getAllStores,
  createStore,
} = require('../controllers/adminController');
const { authenticate, authorizeRoles } = require('../middleware/auth');
const { createUserValidation, createStoreValidation } = require('../middleware/validators');

router.use(authenticate, authorizeRoles('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.post('/users', createUserValidation, createUser);
router.get('/stores', getAllStores);
router.post('/stores', createStoreValidation, createStore);

module.exports = router;
