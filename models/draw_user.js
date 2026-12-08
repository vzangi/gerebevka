'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DrawUser extends Model {
    static associate(models) {
      DrawUser.belongsTo(models.Draw, { foreignKey: 'draw_id', as: 'draw' });
      DrawUser.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
    }
  }
  DrawUser.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    draw_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    sequelize,
    modelName: 'DrawUser',
    tableName: 'DrawUsers',
    timestamps: true
  });
  return DrawUser;
};