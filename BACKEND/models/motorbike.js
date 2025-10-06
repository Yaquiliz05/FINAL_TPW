'use strict';
import { Model }  from 'sequelize'


const motorbikeModel = (sequelize, DataTypes) => {
  class Motorbike extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Motorbike.init({
    idMotorbike: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    purpose: {
      type: DataTypes.STRING(200),
    },
    bran: {
      type: DataTypes.STRING(50),
    },
    model: {
      type: DataTypes.STRING(100),
    },
    modelImg: {
      type: DataTypes.STRING(250),
    },
    description: {
      type: DataTypes.STRING(200),
    },
    pricePEN: {
      type: DataTypes.FLOAT(10, 2),
    },
    priceUSD: {
      type: DataTypes.FLOAT(10, 2),
    },
    tankCapacity: {
      type: DataTypes.STRING(50),
    },
    displacement: {
      type: DataTypes.STRING(50),
    },
    engineStrokes: {
      type: DataTypes.STRING(50),
    },
    engineCylindres: {
      type: DataTypes.STRING(50),
    },
    engineValves: {
      type: DataTypes.STRING(50),
    },
    engineHP: {
      type: DataTypes.STRING(50),
    },
    engineRPM: {
      type: DataTypes.STRING(50),
    },
    torqueNm: {
      type: DataTypes.STRING(50),
    },
    torqueRPM: {
      type: DataTypes.STRING(50),
    },
    engineImg: {
      type: DataTypes.STRING(250),
    },
    engineDescription: {
      type: DataTypes.STRING(200),
    },
    transmissionSpeeds:{
      type: DataTypes.STRING(25),
    },
    designImg: {
      type: DataTypes.STRING(250),
    },
    designDescription: {
      type: DataTypes.STRING(200),
    },
    technologyImg: {
      type: DataTypes.STRING(250),
    },
    technologyDescription: {
      type: DataTypes.STRING(200),
    },
    safetyImg:{
      type: DataTypes.STRING(250),
    },
    safetyDescription: {
      type: DataTypes.STRING(200),
    },
    stock: {
      type: DataTypes.FLOAT(10, 2)
    }
  }, {
    sequelize,
    modelName: 'Motorbike',
    tableName: 'motorbikes',
    timestamps: true
  });
  return Motorbike;
};

export { motorbikeModel }