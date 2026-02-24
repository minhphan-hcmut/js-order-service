import express from 'express';
import InMemoryOrderRepository from './adapters/InMemoryOrderRepository.js';
import OrderService from './application/OrderService.js';
import OrderController from './adapters/http/OrderController.js';
import { mongoose } from 'mongoose';
import MongoOrderRepository from './adapters/db/MongoOrderRepository.js'
import logger from './utils/logger.js';

const app = express();
app.use(express.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://admin:password123@localhost:27017/orders?authSource=admin';
const conn = await mongoose.connect(mongoUri);
// if (!conn) {
//     logger.error(`Error: $(err.message)`)
// }

// 1. Instantiate the Driven Adapter (Repository)
// const repository = new InMemoryOrderRepository();
const repository = new MongoOrderRepository();

// 2. Instantiate the Application Service, injecting the Repository
const service = new OrderService(repository);

// 3. Instantiate the Driving Adapter (Controller), injecting the Service
const controller = new OrderController(service);


// 4. Wire up the routes
app.post('/orders', (req, res) => controller.createOrder(req, res));
app.get('/orders/:id', (req, res) => controller.getOrder(req, res));
app.post('/orders/:id/confirm', (req, res) => controller.confirmOrder(req, res));
app.post('/orders/:id/cancel', (req, res) => controller.cancelOrder(req, res));

app.listen(3000, () => logger.info('server running on port 3000'));