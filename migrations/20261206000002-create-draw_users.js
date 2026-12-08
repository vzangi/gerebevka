'use strict';

const table = 'DrawUsers';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(table, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      draw_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'Draws',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      user_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // Защита от дублирования связей (один пользователь в одном розыгрыше — один раз)
    await queryInterface.addConstraint(table, {
      fields: ['draw_id', 'user_id'],
      type: 'unique',
      name: 'unique_draw_user'
    });

    // Индексы для ускорения запросов по каждой колонке
    await queryInterface.addIndex(table, ['draw_id'], {
      name: 'draw_users_draw_id_idx'
    });
    await queryInterface.addIndex(table, ['user_id'], {
      name: 'draw_users_user_id_idx'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(table);
  }
};