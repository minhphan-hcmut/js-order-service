# 📦 Hexagonal Order Service

Hey there! 👋 I'm a 3rd-year Computer Science student, and this is my project exploring **Hexagonal Architecture (Ports and Adapters)** in Node.js. 

I built this to move away from the standard "MVC" (Model-View-Controller) pattern they teach us in school and learn how real-world, production-grade microservices are structured.

## 🎯 What is this?

It's a simple REST API for managing orders (Create, Get, Confirm, Cancel). But the *features* aren't the point—the *architecture* is. 

I designed this so that the core business logic (the Domain) has **zero dependencies** on the database (MongoDB) or the web framework (Express). 

### Why did I do this?
- **Testability:** I can test the business rules instantly without spinning up a database.
- **Flexibility:** I actually started this project using an in-memory `Map` to store orders. Later, I swapped it out for MongoDB without changing a single line of my core business logic!
- **Clean Code:** It forces me to think about Dependency Injection and the SOLID principles.

---

## 🏗️ Architecture Breakdown

The project is divided into strict layers:

1. **`src/domain/` (The Core)**
   - Contains the `Order` entity and business rules (e.g., "You can't cancel an already confirmed order").
   - **Rule:** NO imports from Express, Mongoose, or any external libraries. Pure JavaScript only.

2. **`src/ports/` (The Interfaces)**
   - Defines *what* the application needs (e.g., `OrderRepository` needs `save` and `findById` methods).
   - It doesn't care *how* the data is saved.

3. **`src/application/` (The Use Cases)**
   - Contains `OrderService.js`. It orchestrates the flow: gets input, calls the domain, and saves via the port.

4. **`src/adapters/` (The Outside World)**
   - **Driving Adapters:** `http/OrderController.js` (Express) receives HTTP requests and calls the Application layer.
   - **Driven Adapters:** `db/MongoOrderRepository.js` (Mongoose) implements the `OrderRepository` port to talk to MongoDB.

5. **`src/server.js` (Composition Root)**
   - The only file that knows about everything. It wires the database, the service, and the controller together using Dependency Injection.

---

## 🚀 Tech Stack

- **Node.js** & **Express** (Web framework)
- **MongoDB** & **Mongoose** (Database)
- **Jest** (Unit testing the domain)
- **Winston** (Structured JSON logging for production readiness)
- **Docker & Docker Compose** (Containerization)

---

## 🛠️ How to Run It

You don't need to install MongoDB locally. Just use Docker!

### 1. Start the app and database
```bash
docker-compose up -d
```
*This spins up the Node.js app on port 3000 and a MongoDB instance.*

### 2. Test the API

**Create an Order:**
```bash
curl -X POST http://localhost:3000/orders \
-H "Content-Type: application/json" \
-d '{
  "id": "123",
  "customerName": "Alice",
  "items": [
    { "name": "Mechanical Keyboard", "quantity": 1, "price": 150 }
  ]
}'
```

**Get the Order:**
```bash
curl http://localhost:3000/orders/123
```

**Confirm the Order:**
```bash
curl -X POST http://localhost:3000/orders/123/confirm
```

### 3. Run the Unit Tests
Because the domain is isolated, the tests run incredibly fast without needing the Docker containers:
```bash
npm install
npm test
```

---

## 📚 What I Learned

Building this was a huge step up from my previous school projects. The biggest "Aha!" moment was realizing that **the database is just a detail**. By using Dependency Injection, I could pass a fake in-memory database to my `OrderService` during testing, and pass the real MongoDB adapter in `server.js`. 

I also learned how to use `winston` for structured JSON logging, which is apparently what companies use to send logs to tools like Datadog or Splunk.

Feel free to check out the code, especially `src/domain/Order.js` and `src/server.js` to see how it all connects!