import logger from "../../utils/logger.js";

class OrderController {
  constructor(orderService) {
    this.orderService = orderService;
  }

  async createOrder(req, res) {
    try {
      const { id, customerName, items } = req.body;
        if (!id || !customerName || !items) {
            logger.warn('Missing required fields in request body');
            return res.status(400).json({error: 'Missing required fields: id, customerName, items'})
      }
      const order = await this.orderService.createOrder(
        id,
        customerName,
        items,
      );
      res.status(201).json(order);
    } catch (error) {
      if (error.name === "OrderError") {
        logger.warn(`Domain error: ${error.message}`);
        res.status(400).json({ error: error.message });
      } else if (error.message === "Order not found") {
        logger.warn(`Not found: ${error.message}`);
        res.status(404).json({ error: error.message });
      } else {
        logger.error(`System Error: ${error.message}`);
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  }

  async getOrder(req, res) {
    try {
      const { id } = req.body;
      const order = await this.orderService.getOrder(id);
      res.status(201).json(order);
    } catch (error) {
      if (error.name === "OrderError") {
        logger.warn(`Domain error: ${error.message}`);
        res.status(400).json({ error: error.message });
      } else if (error.message === "Order not found") {
        // <
        logger.warn(`Not found: ${error.message}`);
        res.status(404).json({ error: error.message });
      } else {
        logger.error(`System Error: ${error.message}`);
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  }
  async confirmOrder(req, res) {
    try {
      const { id } = req.body;
      const order = await this.orderService.confirmOrder(id);
      res.status(201).json(order);
    } catch (error) {
      if (error.name === "OrderError") {
        logger.warn(`Domain error: ${error.message}`);
        res.status(400).json({ error: error.message });
      } else if (error.message === "Order not found") {
        logger.warn(`Not found: ${error.message}`);
        res.status(404).json({ error: error.message });
      } else {
        logger.error(`System Error: ${error.message}`);
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  }
  async cancelOrder(req, res) {
    try {
      const { id } = req.body;
      const order = await this.orderService.cancelOrder(id);
      res.status(201).json(order);
    } catch (error) {
      if (error.name === "OrderError") {
        logger.warn(`Domain error: ${error.message}`);
        res.status(400).json({ error: error.message });
      } else if (error.message === "Order not found") {
        logger.warn(`Not found: ${error.message}`);
        res.status(404).json({ error: error.message });
      } else {
        logger.error(`System Error: ${error.message}`);
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  }
}

export default OrderController;
