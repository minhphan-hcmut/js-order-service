import Order from "../../domain/Order.js";
import OrderRepository from "../../ports/OrderRepository.js";
import OrderModel from "./OrderModel.js";

class MongoOrderRepository extends OrderRepository {
    constructor() {
        super();

    }
    async save(order) {
        await OrderModel.findByIdAndUpdate(order.id, {
            customerName: order.customerName,
            items: order.items,
            status: order.status,
            totalAmount: order.totalAmount,
            createdAt: order.createdAt,
            updated: order.updateAt
        },
            { upsert: true, new: true });
    };
    async findById(id) {
        const doc = await OrderModel.findById(id);
        if (!doc) {
            return null;
        }

        const order = new Order(doc._id, doc.customerName, doc.items);
        order.status = doc.status;
        order.totalAmount = doc.totalAmount;
        order.createdAt = doc.createdAt;
        order.updatedAt = doc.updatedAt;

        return order;

    }
}

export default MongoOrderRepository;