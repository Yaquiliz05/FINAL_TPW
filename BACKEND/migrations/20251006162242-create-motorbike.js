'use strict';

  async function up(queryInterface, Sequelize) {
    await queryInterface.createTable('Motorbikes', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      purpose: {
      type: Sequelize.STRING(200),
    },
    bran: {
      type: Sequelize.STRING(50),
    },
    model: {
      type: Sequelize.STRING(100),
    },
    modelImg: {
      type: Sequelize.STRING(250),
    },
    description: {
      type: Sequelize.STRING(200),
    },
    pricePEN: {
      type: Sequelize.FLOAT(10, 2),
    },
    priceUSD: {
      type: Sequelize.FLOAT(10, 2),
    },
    tankCapacity: {
      type: Sequelize.STRING(50),
    },
    displacement: {
      type: Sequelize.STRING(50),
    },
    engineStrokes: {
      type: Sequelize.STRING(50),
    },
    engineCylindres: {
      type: Sequelize.STRING(50),
    },
    engineValves: {
      type: Sequelize.STRING(50),
    },
    engineHP: {
      type: Sequelize.STRING(50),
    },
    engineRPM: {
      type: Sequelize.STRING(50),
    },
    torqueNm: {
      type: Sequelize.STRING(50),
    },
    torqueRPM: {
      type: Sequelize.STRING(50),
    },
    engineImg: {
      type: Sequelize.STRING(250),
    },
    engineDescription: {
      type: Sequelize.STRING(200),
    },
    transmissionSpeeds:{
      type: Sequelize.STRING(25),
    },
    designImg: {
      type: Sequelize.STRING(250),
    },
    designDescription: {
      type: Sequelize.STRING(200),
    },
    technologyImg: {
      type: Sequelize.STRING(250),
    },
    technologyDescription: {
      type: Sequelize.STRING(200),
    },
    safetyImg:{
      type: Sequelize.STRING(250),
    },
    safetyDescription: {
      type: Sequelize.STRING(200),
    },
    stock: {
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
    await queryInterface.dropTable('Motorbikes');
  }

  export { up, down}