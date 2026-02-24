import OrderRepository from "../ports/OrderRepository.js";

class InMemoryOrderRepository extends OrderRepository {
    constructor() {
        super()
        this.orders = new Map();
    }
    async save(order) {
        this.orders.set(order.id, order)
    }
    async findById(id) {
        return this.orders.get(id);
    }
}

export default InMemoryOrderRepository;