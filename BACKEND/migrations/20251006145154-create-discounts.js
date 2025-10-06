'use strict';


  async function up(queryInterface, Sequelize) {
    await queryInterface.createTable('Discounts', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      idDiscount: {
        type: Sequelize.INTEGER
      },
      code: {
        type: Sequelize.STRING(50)
      },
      description: {
        type: Sequelize.STRING(200)
      },
      type: {
        type: Sequelize.STRING(50)
      },
      total: {
        type: Sequelize.FLOAT(10, 2)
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
  }
  async function down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Discounts');
  }

  export { up, down }