'use strict'


class OrderError extends Error {
    constructor(message) {
        super(message);
        this.name = 'OrderError'
    }
};



export default OrderError;