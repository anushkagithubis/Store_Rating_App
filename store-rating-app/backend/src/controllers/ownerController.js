const { Store, Rating, User } = require('../models');

const getOwnerDashboard = async (req, res) => {
  try {
    const store = await Store.findOne({
      where: { owner_id: req.user.id },
      include: [
        {
          model: Rating,
          as: 'ratings',
          include: [
            {
              model: User,
              as: 'rater',
              attributes: ['id', 'name', 'email'],
            },
          ],
        },
      ],
    });

    if (!store) {
      return res.status(404).json({ message: 'No store linked to your account.' });
    }

    const ratings = store.ratings || [];
    const avgRating =
      ratings.length > 0
        ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
        : null;

    const raters = ratings.map((r) => ({
      userId: r.rater.id,
      name: r.rater.name,
      email: r.rater.email,
      score: r.score,
      ratedAt: r.updatedAt,
    }));

    return res.status(200).json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
      },
      avgRating,
      totalRatings: ratings.length,
      raters,
    });
  } catch (err) {
    console.error('Owner dashboard error:', err);
    return res.status(500).json({ message: 'Failed to fetch dashboard data.' });
  }
};

module.exports = { getOwnerDashboard };
