# Online Food Ordering System

A full-stack online food ordering web application that allows customers to browse food, manage a shopping cart, save delivery addresses, place orders, and track their order history.

The application uses a containerized frontend and backend architecture with Docker Compose.

## Features

- Customer registration and login
- Secure password hashing
- JWT authentication using HTTP-only cookies
- Customer profile management
- Browse and search food items
- Food category filtering
- Add food items to cart
- Update item quantities and remove cart items
- Manage delivery addresses
- Place orders using Cash on Delivery (COD)
- View order history and order status
- Customer dashboard with order statistics and recent orders
- Dashboard order notifications
- Automatic order delivery status scheduler

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Font Awesome
- Google Fonts (Poppins)
- Nginx

### Backend
- Node.js 22
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- cookie-parser
- CORS
- dotenv

### DevOps and Containerization
- Docker
- Docker Compose
- Docker Desktop
- Docker Networking
- Docker Images and Containers

## Project Architecture

The application is divided into two main services:

| Service | Technology | Port |
|---|---|---|
| Frontend | HTML, CSS, JavaScript, Nginx | 8080 |
| Backend | Node.js, Express.js | 3000 |
| Database | MongoDB Atlas | Cloud |

Docker Compose manages the frontend and backend containers through a shared Docker network.

MongoDB Atlas is used as the external database service.

## Project Structure

```text
ONLINE_FOOD_ORDERING_SYSTEM/
│
├── client/
│   ├── css/
│   ├── js/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf
│   ├── cart.html
│   ├── checkout.html
│   ├── customer-dashboard.html
│   ├── explore-food.html
│   ├── index.html
│   ├── login.html
│   ├── my-orders.html
│   ├── profile.html
│   └── register.html
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── model/
│   │   ├── router/
│   │   ├── utils/
│   │   │   └── orderScheduler.js
│   │   └── app.js
│   │
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── docker-compose.yml
├── 01-frontend-dockerization.md
├── 02-backend-dockerization.md
├── 03-docker-command.md
├── .gitignore
└── README.md
```

## Requirements

### For Local Development
- Node.js (LTS version recommended)
- npm
- MongoDB Atlas account
- Visual Studio Code (recommended)
- Live Server extension for VS Code

### For Docker Development
- Docker Desktop
- Docker Engine
- Docker Compose

## Installation and Setup

### Method 1: Traditional Local Development

#### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ONLINE_FOOD_ORDERING_SYSTEM
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your GitHub repository URL.

#### 2. Install Backend Dependencies

```bash
cd server
npm install
```

#### 3. Configure Environment Variables

Create a `.env` file inside the `server/` directory.

Add the required environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
FRONTEND_URL=http://127.0.0.1:5500
```

Use the exact environment variable names expected by your backend configuration.

Never commit your real `.env` file to GitHub.

#### 4. Start the Backend

From the `server/` directory:

```bash
npm start
```

For development:

```bash
npm run dev
```

The backend API runs on:

http://127.0.0.1:3000

#### 5. Start the Frontend

Open the `client/` directory in Visual Studio Code.

Run Live Server using `index.html`.

Frontend URL:

http://127.0.0.1:5500

Ensure the backend CORS configuration allows the frontend origin.

---

### Method 2: Run Using Docker Compose (Recommended)

Docker Compose allows us to run the frontend and backend together without manually starting each service.

#### 1. Install Docker Desktop

Install Docker Desktop and make sure Docker Engine is running.

Verify the installation:

```powershell
docker --version
docker compose version
```

#### 2. Configure Environment Variables

Create the environment file:

`server/.env`

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
FRONTEND_URL=http://localhost:8080
```

Use your actual MongoDB Atlas connection string and a secure JWT secret.

Make sure your MongoDB Atlas network access settings allow connections from your deployment environment.

#### 3. Build and Start the Application

From the project root directory:

```powershell
docker compose up --build -d
```

This command:

- Builds the frontend Docker image.
- Builds the backend Docker image.
- Creates the Docker network.
- Creates the frontend container.
- Creates the backend container.
- Starts both services in the background.

#### 4. Check Running Containers

```powershell
docker compose ps
```

Both frontend and backend services should show as running.

#### 5. Access the Application

Frontend:

http://localhost:8080

Backend:

http://localhost:3000

Backend API root:

http://localhost:3000/

Expected response:

```text
Online Food Ordering API is running!
```

#### 6. View Application Logs

Backend logs:

```powershell
docker compose logs -f backend
```

Frontend logs:

```powershell
docker compose logs -f frontend
```

#### 7. Stop the Application

```powershell
docker compose stop
```

This stops the containers without removing them.

#### 8. Start the Application Again

```powershell
docker compose start
```

#### 9. Stop and Remove Containers

```powershell
docker compose down
```

This stops and removes the containers and default Compose network. It does not normally remove images or named volumes.

---

## Docker Configuration

### Frontend Dockerization

Location: `client/Dockerfile`

The frontend uses Nginx to serve static HTML, CSS, and JavaScript files.

### Backend Dockerization

Location: `server/Dockerfile`

The backend uses Node.js 22 Alpine as its base image.

Dependencies are installed inside the container using:

```bash
npm ci --omit=dev
```

The backend starts using:

```bash
npm start
```

### Docker Compose

Location: `docker-compose.yml`

Docker Compose manages both application services.

| Service | Container Name | Host Port |
|---|---|---|
| Frontend | food-frontend | 8080 |
| Backend | food-backend | 3000 |

The services communicate through the Docker Compose network.

The frontend uses the backend service through the configured Nginx/API routing.

## API Overview

The API base path is `/api`.

| Module | Method | Endpoint | Description |
|---|---|---|---|
| Authentication | POST | `/api/auth/register` | Register a customer |
| Authentication | POST | `/api/auth/login` | Log in a customer |
| Authentication | GET | `/api/auth/profile` | Get logged-in customer profile |
| Authentication | POST | `/api/auth/logout` | Log out |
| Cart | POST | `/api/cart/add` | Add an item to cart |
| Cart | GET | `/api/cart` | Get customer's cart |
| Cart | PUT | `/api/cart/update/:foodId` | Update cart item quantity |
| Cart | DELETE | `/api/cart/remove/:foodId` | Remove cart item |
| Cart | DELETE | `/api/cart/clear` | Clear cart |
| Addresses | POST | `/api/addresses/add` | Add delivery address |
| Addresses | GET | `/api/addresses` | Get saved addresses |
| Addresses | PUT | `/api/addresses/default/:addressId` | Set default address |
| Addresses | DELETE | `/api/addresses/:addressId` | Delete address |
| Orders | POST | `/api/orders/place` | Place an order |
| Orders | GET | `/api/orders/my-orders` | Get customer orders |

Protected endpoints require customer authentication.

Refer to the route and controller files for the exact request body and response formats.

## Order and Payment Information

- Checkout currently supports Cash on Delivery (COD).
- Orders are initially created with a pending payment status.
- Order statuses include confirmed, preparing, out for delivery, delivered, and cancelled.
- Automatic order delivery scheduling is handled by the backend.
- Estimated delivery time is an estimate; an order is only delivered when its status is updated accordingly.

## Security

- Keep `.env` files and secret values private.
- Never commit `node_modules/`.
- Never commit MongoDB credentials or JWT secrets.
- Passwords must be stored as hashes, never as plain text.
- Authentication tokens are stored in HTTP-only cookies.
- Validate user input and verify authorization on the backend.
- Configure appropriate MongoDB Atlas network access.
- Before production deployment, configure HTTPS, secure cookies, production CORS settings, and trusted server-side food prices.

## Documentation

Additional Docker documentation is available in the project:

| File | Description |
|---|---|
| `01-frontend-dockerization.md` | Frontend Docker configuration |
| `02-backend-dockerization.md` | Backend Docker configuration |
| `03-docker-command.md` | Docker commands and explanations |

## Author

**Ashutosh Mohanty**

Developed as a full-stack web development project.
