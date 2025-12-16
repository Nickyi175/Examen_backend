const { Pedido, Detalle_pedido, Producto } = require('../models');

// Obtener todos los pedidos
exports.getAllPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.findAll({
      include: [{
        model: Detalle_pedido,
        include: [{ model: Producto }]
      }]
    });
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener un pedido por ID
exports.getPedidoById = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id, {
      include: [{
        model: Detalle_pedido,
        include: [{ model: Producto }]
      }]
    });
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un nuevo pedido
exports.createPedido = async (req, res) => {
  try {
    const { detalles, ...pedidoData } = req.body;
    
    // Crear el pedido
    const pedido = await Pedido.create(pedidoData);
    
    // Crear los detalles del pedido si existen
    if (detalles && detalles.length > 0) {
      const detallesConPedidoId = detalles.map(detalle => ({
        ...detalle,
        pedido_id: pedido.id
      }));
      await Detalle_pedido.bulkCreate(detallesConPedidoId);
    }
    
    // Obtener el pedido completo con sus detalles
    const pedidoCompleto = await Pedido.findByPk(pedido.id, {
      include: [{
        model: Detalle_pedido,
        include: [{ model: Producto }]
      }]
    });
    
    res.status(201).json(pedidoCompleto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar un pedido
exports.updatePedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    await pedido.update(req.body);
    
    // Obtener el pedido actualizado con sus detalles
    const pedidoActualizado = await Pedido.findByPk(req.params.id, {
      include: [{
        model: Detalle_pedido,
        include: [{ model: Producto }]
      }]
    });
    
    res.json(pedidoActualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar el estado de un pedido
exports.updateEstadoPedido = async (req, res) => {
  try {
    const { status } = req.body;
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    await pedido.update({ status });
    res.json(pedido);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar un pedido
exports.deletePedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    await pedido.destroy();
    res.json({ message: 'Pedido eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
