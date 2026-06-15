const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const { User, Store, Rating } = require('../models');

const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      User.count({ where: { role: { [Op.in]: ['user', 'store_owner'] } } }),
      Store.count(),
      Rating.count(),
    ]);

    return res.status(200).json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error('Dashboard stats error:', err);
    return res.status(500).json({ message: 'Failed to fetch dashboard stats.' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'name', order = 'ASC' } = req.query;

    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };
    if (role) where.role = role;

    const validSortFields = ['name', 'email', 'address', 'role', 'createdAt'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const users = await User.findAll({
      where,
      attributes: { exclude: ['password'] },
      order: [[sortField, sortOrder]],
    });

    return res.status(200).json({ users });
  } catch (err) {
    console.error('Get users error:', err);
    return res.status(500).json({ message: 'Failed to fetch users.' });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    let avgRating = null;
    if (user.role === 'store_owner') {
      const store = await Store.findOne({
        where: { owner_id: user.id },
        include: [{ model: Rating, as: 'ratings', attributes: ['score'] }],
      });

      if (store && store.ratings.length > 0) {
        const total = store.ratings.reduce((sum, r) => sum + r.score, 0);
        avgRating = (total / store.ratings.length).toFixed(1);
      }
    }

    return res.status(200).json({ user, avgRating });
  } catch (err) {
    console.error('Get user by id error:', err);
    return res.status(500).json({ message: 'Failed to fetch user.' });
  }
};

const createUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { name, email, password, address, role } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'This email is already registered.' });
    }

    const user = await User.create({ name, email, password, address, role: role || 'user' });

    return res.status(201).json({
      message: 'User created successfully.',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Create user error:', err);
    return res.status(500).json({ message: 'Failed to create user.' });
  }
};

const getAllStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', order = 'ASC' } = req.query;

    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const validSortFields = ['name', 'email', 'address', 'createdAt'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({
      where,
      include: [{ model: Rating, as: 'ratings', attributes: ['score'] }],
      order: [[sortField, sortOrder]],
    });

    const result = stores.map((store) => {
      const ratings = store.ratings || [];
      const avgRating =
        ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
          : null;
      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        avgRating,
        totalRatings: ratings.length,
      };
    });

    return res.status(200).json({ stores: result });
  } catch (err) {
    console.error('Get stores error:', err);
    return res.status(500).json({ message: 'Failed to fetch stores.' });
  }
};

const createStore = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { name, email, address, owner_id } = req.body;

    const existing = await Store.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'A store with this email already exists.' });
    }

    const store = await Store.create({ name, email, address, owner_id: owner_id || null });

    return res.status(201).json({ message: 'Store created successfully.', store });
  } catch (err) {
    console.error('Create store error:', err);
    return res.status(500).json({ message: 'Failed to create store.' });
  }
};

module.exports = { getDashboardStats, getAllUsers, getUserById, createUser, getAllStores, createStore };
