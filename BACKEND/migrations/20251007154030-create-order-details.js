'use strict';


async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('OrderDetails', {
    idOrderDetails: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      idOrder: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { 
          model: 'orders',
           key: 'idorder'
           },
      },
      idMotorbike: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { 
          model: 'motorbikes',
           key: 'idMotorbike'
           },
      },
     
      amount: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
      
    },
  });
}

async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('OrderDetails');
}

export { up, down }