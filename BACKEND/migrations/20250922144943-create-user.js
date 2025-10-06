'use strict';
/** @type {import('sequelize-cli').Migration} */

  async function up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      idUser: {
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      firsname: {
        type: Sequelize.STRING,
        allowNull: false
      },
      lastname: {
        type: Sequelize.STRING,
        allowNull: false
      },
      birthdate: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      gender: {
        type: Sequelize.STRING,
        allowNull: false
      },
      role: {
        type: Sequelize.STRING,
        allowNull: false
      },
      phone: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false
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
    await queryInterface.dropTable('Users');
  }

export { down, up }