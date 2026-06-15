const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const { Store, Rating, User } = require('../models');

const listStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', order = 'ASC' } = req.query;

    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const validSortFields = ['name', 'address', 'createdAt'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const sortOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({
      where,
      include: [{ model: Rating, as: 'ratings', attributes: ['score', 'user_id'] }],
      order: [[sortField, sortOrder]],
    });

    const userId = req.user.id;

    const result = stores.map((store) => {
      const ratings = store.ratings || [];
      const avgRating =
        ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
          : null;

      const myRating = ratings.find((r) => r.user_id === userId);

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        email: store.email,
        avgRating,
        totalRatings: ratings.length,
        myRating: myRating ? myRating.score : null,
      };
    });

    return res.status(200).json({ stores: result });
  } catch (err) {
    console.error('List stores error:', err);
    return res.status(500).json({ message: 'Failed to fetch stores.' });
  }
};

const submitRating = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { store_id, score } = req.body;
    const user_id = req.user.id;

    const store = await Store.findByPk(store_id);
    if (!store) {
      return res.status(404).json({ message: 'Store not found.' });
    }

    const [rating, created] = await Rating.findOrCreate({
      where: { user_id, store_id },
      defaults: { score },
    });

    if (!created) {
      rating.score = score;
      await rating.save();
      return res.status(200).json({ message: 'Your rating has been updated.', rating });
    }

    return res.status(201).json({ message: 'Rating submitted successfully.', rating });
  } catch (err) {
    console.error('Submit rating error:', err);
    return res.status(500).json({ message: 'Failed to submit rating.' });
  }
};

module.exports = { listStores, submitRating };
