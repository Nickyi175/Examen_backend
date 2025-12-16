'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Pedido extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.hasMany(models.Detalle_pedido, { foreignKey: "pedido_id" });
    }
  }
  Pedido.init({
    subtotal: DataTypes.DECIMAL,
    costo_delivery: DataTypes.DECIMAL,
    total: DataTypes.DECIMAL,
    tipo_entrega: DataTypes.STRING,
    metodo_pago: DataTypes.STRING,
    estado_pago: DataTypes.STRING,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Pedido',
  });
  return Pedido;
};