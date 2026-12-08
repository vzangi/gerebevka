'use strict';

const table = 'DrawItems';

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
      number: {
        allowNull: false,
        type: Sequelize.INTEGER
      },
      user_id: {
        allowNull: true,               // ← жребий ещё не выбран
        type: Sequelize.INTEGER,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'           // ← при удалении пользователя жребий остаётся свободным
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

    // В одном розыгрыше номер жребия уникален
    await queryInterface.addConstraint(table, {
      fields: ['draw_id', 'number'],
      type: 'unique',
      name: 'unique_draw_number'
    });

    // Один пользователь не может выбрать два жребия в одном розыгрыше
    await queryInterface.addConstraint(table, {
      fields: ['draw_id', 'user_id'],
      type: 'unique',
      name: 'unique_draw_user_item'
    });

    // Индексы для частых запросов
    await queryInterface.addIndex(table, ['draw_id'], {
      name: 'draw_items_draw_id_idx'
    });
    await queryInterface.addIndex(table, ['user_id'], {
      name: 'draw_items_user_id_idx'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(table);
  }
};