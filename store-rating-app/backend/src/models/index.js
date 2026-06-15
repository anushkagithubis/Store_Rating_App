const db = require('../config/database');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// A store belongs to one owner (user with role store_owner)
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });
User.hasOne(Store, { foreignKey: 'owner_id', as: 'store' });

// Ratings link users to stores
Rating.belongsTo(User, { foreignKey: 'user_id', as: 'rater' });
Rating.belongsTo(Store, { foreignKey: 'store_id', as: 'store' });
User.hasMany(Rating, { foreignKey: 'user_id', as: 'ratings' });
Store.hasMany(Rating, { foreignKey: 'store_id', as: 'ratings' });

module.exports = { db, User, Store, Rating };
