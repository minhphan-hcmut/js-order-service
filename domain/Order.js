'use strict'

import OrderError from "./errors/OrderError";
import OrderStatus from "./OrderStatus";


const hasName = (item) => item.name !== null;
const validQuantity = (item) => item.quantity > 0;
const validPrice = (item) => item.Price > 0;

class Order {
    constructor(id, customerName, items) {
        
        if (items ) {
            if (this.validateOrder(items)) {
                this.items = items
                this.status = OrderStatus.PENDING;
                this.totalAmount = items.reduce((acc, ele) => {
                    acc + (ele.quantity * ele.price);
                }, 0);
                this.creatAt = new Date();
                this.updatedAt = new Date();
            } else {
                throw OrderError('error in items')
            }
        } else {
            throw OrderError("error in items");
        }
    }
    confirm() {
        if (this.status !== PENDING) {
            throw OrderError("error in confirm")
        } else {
            this.status = CONFIRMED;
        }
    }
    cancel() {
        if (this.status !== PENDING) {
            throw OrderError("error in cancel")
        } else {
            this.status = CANCELLED;
        }
    }

    validateOrder = function (orderItems) {
        const requirements = [
            hasName,
            validQuantity,
            validPrice
        ]
        requirements.every(requirement => requirement(orderItems))
    }
}