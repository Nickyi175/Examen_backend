"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Detalle_pedido extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.Pedido, { foreignKey: "pedido_id" });
      this.belongsTo(models.Producto, { foreignKey: "producto_id" });
    }
  }
  Detalle_pedido.init(
    {
      id_pedido: DataTypes.INTEGER,
      id_producto: DataTypes.INTEGER,
      cantidad: DataTypes.INTEGER,
      precio: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "Detalle_pedido",
    }
  );
  return Detalle_pedido;
};
