const { Detalle_pedido, Pedido, Producto } = require('../models');

// Obtener todos los detalles de pedidos
exports.getAllDetallesPedido = async (req, res) => {
  try {
    const detalles = await Detalle_pedido.findAll({
      include: [
        { model: Pedido },
        { model: Producto }
      ]
    });
    res.json(detalles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener detalles de un pedido específico
exports.getDetallesByPedidoId = async (req, res) => {
  try {
    const detalles = await Detalle_pedido.findAll({
      where: { pedido_id: req.params.pedidoId },
      include: [{ model: Producto }]
    });
    res.json(detalles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener un detalle por ID
exports.getDetalleById = async (req, res) => {
  try {
    const detalle = await Detalle_pedido.findByPk(req.params.id, {
      include: [
        { model: Pedido },
        { model: Producto }
      ]
    });
    if (!detalle) {
      return res.status(404).json({ error: 'Detalle de pedido no encontrado' });
    }
    res.json(detalle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un nuevo detalle de pedido
exports.createDetallePedido = async (req, res) => {
  try {
    const detalle = await Detalle_pedido.create(req.body);
    res.status(201).json(detalle);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar un detalle de pedido
exports.updateDetallePedido = async (req, res) => {
  try {
    const detalle = await Detalle_pedido.findByPk(req.params.id);
    if (!detalle) {
      return res.status(404).json({ error: 'Detalle de pedido no encontrado' });
    }
    await detalle.update(req.body);
    res.json(detalle);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar un detalle de pedido
exports.deleteDetallePedido = async (req, res) => {
  try {
    const detalle = await Detalle_pedido.findByPk(req.params.id);
    if (!detalle) {
      return res.status(404).json({ error: 'Detalle de pedido no encontrado' });
    }
    await detalle.destroy();
    res.json({ message: 'Detalle de pedido eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
