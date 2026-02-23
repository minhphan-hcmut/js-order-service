import Order from "../domain/Order"

class OrderService {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
    }
    async createOrder(id, customerName, items) {
        const newOrder = new Order(id, customerName, items);
        if (!newOrder) {
            throw new Error('Error in create Order');
        }
        await this.orderRepository.save(newOrder);
        return newOrder;
    }
    async getOrder(id) {
        const order = await this.orderRepository.findById(id);
        if (!order) {
            throw new Error('Order not found');
        }
        return order;
    }
    async confirmOrder(id) {
        const order = await this.getOrder(id);
        order.confirm();
        await this.orderRepository.save(order);
    }
    async cancelOrder(id) {
        const order = await this.getOrder(id);
        order.cancel();
        await this.orderRepository.save(order);
    }
}


export default OrderService;