import Order from "../Order";
import OrderStatus from "../OrderStatus";
import OrderError from "../errors/OrderError";


describe('Order Domain Entity', () => {
    const validItems = [
        { name: 'Laptop', quantity: 1, price: 1000 },
        { name: 'Mouse', quantity: 2, price: 50 }
    ];
    
    describe('Creation', () => {
        it('should create a valid order with PENDING status and correct total amount', () => {
            const order = new Order('1', 'John Doe', validItems);
            expect(order.id).toBe('1');
            expect(order.status).toBe(OrderStatus.PENDING);
            expect(order.totalAmount).toBe(1100); // 1000 + (2 * 50)
        });

        it('should throw OrderError if items array is empty', () => {
            expect(() => new Order('1', 'John Doe', [])).toThrow(OrderError);
        });
        it('should throw OrderError if an item has a negative price', () => {
            const invalidItems = [{ name: 'laptop', quantity: 1, price: -100 }]
            expect(() => new Order('1', 'Joe jose', invalidItems)).toThrow(OrderError);
        });
        it('should throw OrderError if an item has a negative quantity', () => {
            const invalidItems = [{ name: 'laptop', quantity: -1, price: 100 }]
            expect(() => new Order('1', 'Joe jose', invalidItems)).toThrow(OrderError);
        });
        // Add more validation tests...
    });

    describe('State Transitions', () => {
        // Add transition tests...
        it('should successfully transition from PENDING to CONFIRMED', () => {
            const order = new Order(1, "jose", validItems);
            order.confirm();
            expect(order.status).toBe(OrderStatus.CONFIRMED);
        }) 
        it('should successfully transition from PENDING to CANCELLED', () => {
            const order = new Order(1, "jose", validItems);
            order.cancel();
            expect(order.status).toBe(OrderStatus.CANCELLED);
        });
        it('should throw OrderError when trying to confirm an already CONFIRMED order', () => {
            const order = new Order('1', 'John Doe', validItems);
            order.confirm(); // It is now confirmed
            // TODO: expect calling order.confirm() again to throw OrderError
            expect(()=> order.confirm()).toThrow(OrderError)
        });

        it('should throw OrderError when trying to cancel an already CONFIRMED order', () => {
            const order = new Order('1', 'John Doe', validItems);
            order.confirm(); // It is now confirmed
            // TODO: expect calling order.cancel() to throw OrderError
            expect(() => order.cancel()).toThrow(OrderError)
        }); 
    });
});