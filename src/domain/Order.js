'use strict'

import OrderError from "./errors/OrderError.js";
import OrderStatus from "./OrderStatus.js";


const hasName = (item) => item.name !== null;
const validQuantity = (item) => item.quantity >= 0;
const validPrice = (item) => item.price >= 0;

class Order {
    constructor(id, customerName, items) {
        
        if (items ) {
            if (this.validateOrder(items)) {
                this.id = id;
                this.customerName = customerName;
                this.items = items
                this.status = OrderStatus.PENDING;
                this.totalAmount = items.reduce((acc, ele) => 
                    acc + (ele.quantity * ele.price), 0);
                this.createdAt = new Date();
                this.updatedAt = new Date();
            } else {
                throw new OrderError('error in items')
            }
        } else {
            throw new OrderError("error in items");
        }
    }
    confirm() {
        if (this.status !== OrderStatus.PENDING) {
            throw new OrderError("error in confirm")
        } else {
            this.status = OrderStatus.CONFIRMED;
        }
    }
    cancel() {
        if (this.status !== OrderStatus.PENDING) {
            throw new OrderError("error in cancel")
        } else {
            this.status = OrderStatus.CANCELLED;
        }
    }

    validateOrder = function (orderItems) {
        if (!Array.isArray(orderItems) || orderItems.length === 0) return false;
        const requirements = [
            hasName,
            validQuantity,
            validPrice
        ]
        return orderItems.every(item => requirements.every(req => req(item)))
    }
}

export default Order;