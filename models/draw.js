'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Draw extends Model {
    static associate(models) {
      // связь many-to-many через DrawUser
      Draw.belongsToMany(models.User, {
        through: models.DrawUser,
        foreignKey: 'draw_id',
        otherKey: 'user_id',
        as: 'users'
      });

      Draw.hasMany(models.DrawItem, {
        foreignKey: 'draw_id',
        as: 'items'
      });
    }
  }

  Draw.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
  }, {
    sequelize,
    modelName: 'Draw',
  });

  return Draw;
};