# 02 - Backend Dockerization

## 1. Introduction

In this section, we Dockerize the backend of our Online Food Ordering System.

Our backend uses:

- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- Automatic Order Delivery Scheduler

We use Docker to package our backend application into a container so it can run consistently across different environments.

### Backend Configuration

| Component | Configuration |
|---|---|
| Runtime | Node.js 22 |
| Base Image | node:22-alpine |
| Framework | Express.js |
| Database | MongoDB Atlas |
| Backend Port | 3000 |
| Container Name | food-backend |

---

## 2. Backend Dockerfile

Location: `server/Dockerfile`

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### Explanation of Dockerfile Instructions

**1. FROM node:22-alpine**

- Specifies the base image.
- Provides Node.js 22.
- Alpine Linux keeps the image lightweight.

**2. WORKDIR /app**

- Creates and sets `/app` as the working directory inside the container.
- All following commands execute from this directory.

**3. COPY package*.json ./**

- Copies package.json and package-lock.json into the container.
- Copies dependency information before application source code.

**4. RUN npm ci --omit=dev**

- Installs dependencies using package-lock.json.
- `npm ci` provides a clean, reproducible installation.
- `--omit=dev` skips development dependencies such as Nodemon.

**5. COPY . .**

- Copies the remaining backend application files into the container.

**6. EXPOSE 3000**

- Documents that the backend listens on port 3000.
- Does not itself publish the port to your computer.

**7. CMD ["npm", "start"]**

- Executes the start script from package.json.
- Starts our Node.js backend server.

---

## 3. Backend .dockerignore

Location: `server/.dockerignore`

```text
node_modules
.env
*.log
npm-debug.log
```

### Why do we use .dockerignore?

It prevents unnecessary files from being included in the Docker build context.

- `node_modules`: Dependencies are installed inside Docker.
- `.env`: Prevents secret environment variables from being copied into the image.
- `*.log`: Excludes log files.
- `npm-debug.log`: Excludes npm debug logs.

**Important:** We load the `.env` file separately at container runtime using Docker Compose.

---

## 4. Environment Variables

Our backend requires the following environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=your_frontend_origin
```

Actual values are stored in:

`server/.env`

### Why do we use environment variables?

Environment variables keep configuration and sensitive information outside our application source code.

Examples:

- PORT: Backend server port.
- MONGO_URI: MongoDB Atlas connection.
- JWT_SECRET: JWT authentication secret.
- FRONTEND_URL: Allowed frontend origin for CORS.

**Security:** Never commit your real `.env` file or credentials to GitHub.

---

## 5. Backend Server Configuration

Location: `server/server.js`

Our backend startup code:

```javascript
require('dotenv').config();

const startOrderScheduler = require('./src/utils/orderScheduler');
const connectDB = require('./src/config/db');
const app = require('./src/app');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        // Start automatic order delivery scheduler
        startOrderScheduler();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server started on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
```

### Important: Why 0.0.0.0?

Inside Docker, our backend must listen on `0.0.0.0` to accept connections through the container network interface.

If we listen only on `localhost` inside the container, other containers may not be able to access our backend.

### Backend Startup Flow

1. Load environment variables.
2. Connect to MongoDB Atlas.
3. Start the automatic order-delivery scheduler.
4. Start the Express server on port 3000.

---

## 6. Automatic Order Delivery Scheduler

Our project also contains an automatic order-delivery scheduler.

Location:

`server/src/utils/orderScheduler.js`

The scheduler runs as part of our backend application.

Its purpose is to automatically update eligible orders to the delivered status based on their estimated delivery time.

The scheduler starts after the database connection succeeds.

**Important:** The scheduler runs inside the backend container. When the backend process stops, the scheduler also stops. It starts again when the backend restarts.

---

## 7. Docker Compose Backend Configuration

Location: `docker-compose.yml`

Our backend service is configured inside Docker Compose.

```yaml
services:
  backend:
    build:
      context: ./server
      dockerfile: Dockerfile
    container_name: food-backend
    env_file:
      - ./server/.env
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Explanation

**build**

Builds the backend image using the Dockerfile.

**context: ./server**

Specifies the backend directory as the Docker build context.

**dockerfile: Dockerfile**

Specifies the Dockerfile to use.

**container_name: food-backend**

Assigns a readable name to our backend container.

**env_file**

Loads environment variables from `server/.env`.

**ports: "3000:3000"**

Maps:

- Host port: 3000
- Container port: 3000

**restart: unless-stopped**

Automatically restarts the container after many unexpected stops unless it has been explicitly stopped.

---

## 8. Building Backend Docker Image

Command:

```powershell
docker build -t food-ordering-backend ./server
```

### Explanation

- `docker build`: Builds a Docker image.
- `-t`: Assigns a name to the image.
- `food-ordering-backend`: Image name.
- `./server`: Backend directory containing the Dockerfile.

After successful execution, Docker creates the backend image.

---

## 9. Checking Docker Images

Command:

```powershell
docker images
```

### Explanation

Displays locally available Docker images.

Example:

```text
IMAGE                     TAG
food-ordering-backend    latest
food-ordering-frontend   latest
```

This helps us verify that both frontend and backend images have been created.

---

## 10. Running Backend Container Individually

Command:

```powershell
docker run -d `
  --name food-backend `
  --env-file ./server/.env `
  -p 3000:3000 `
  food-ordering-backend
```

### Explanation

**docker run**

Creates and starts a container.

**-d**

Runs the container in detached mode (background).

**--name food-backend**

Assigns the container name.

**--env-file ./server/.env**

Loads environment variables from the backend `.env` file.

**-p 3000:3000**

Maps host port 3000 to container port 3000.

**food-ordering-backend**

Specifies the image used to create the container.

---

## 11. Checking Running Containers

Command:

```powershell
docker ps
```

### Explanation

Displays currently running Docker containers.

To display all containers, including stopped ones:

```powershell
docker ps -a
```

---

## 12. Checking Backend Logs

Command:

```powershell
docker logs food-backend
```

### Explanation

Displays the backend container logs.

Expected output includes:

```text
Database Connected Successfully
Server started on port 3000
```

To continuously follow new logs:

```powershell
docker logs -f food-backend
```

Press `Ctrl + C` to stop following logs. The container continues running.

---

## 13. Running the Complete Project Using Docker Compose

Instead of running frontend and backend individually, we use Docker Compose to manage both services together.

Command:

```powershell
docker compose up --build -d
```

### Explanation

**docker compose**

Uses the Docker Compose configuration file.

**up**

Creates and starts the services.

**--build**

Builds or rebuilds images before starting services.

**-d**

Runs containers in the background.

Docker Compose also creates a shared network for the services.

---

## 14. Checking Docker Compose Services

Command:

```powershell
docker compose ps
```

### Explanation

Displays the status of all services managed by Docker Compose.

Expected services:

| Service | Container | Port |
|---|---|---|
| Frontend | food-frontend | 8080 |
| Backend | food-backend | 3000 |

---

## 15. Viewing Backend Logs Through Compose

Command:

```powershell
docker compose logs backend
```

Displays backend logs through Docker Compose.

To continuously follow the logs:

```powershell
docker compose logs -f backend
```

---

## 16. Restarting Backend

Command:

```powershell
docker compose restart backend
```

Restarts only the backend service.

This is useful when we need to restart the backend without restarting the frontend.

---

## 17. Stopping Docker Compose

Command:

```powershell
docker compose stop
```

Stops the running services without removing their containers.

To start them again:

```powershell
docker compose start
```

To stop and remove the Compose containers and network:

```powershell
docker compose down
```

This does not normally remove images or named volumes.

---

## 18. Important Docker Commands Summary

| Command | Purpose |
|---|---|
| `docker build` | Builds an image. |
| `docker images` | Lists Docker images. |
| `docker run` | Creates and starts a container. |
| `docker ps` | Shows running containers. |
| `docker ps -a` | Shows all containers. |
| `docker logs` | Displays container logs. |
| `docker stop` | Stops a container. |
| `docker start` | Starts a stopped container. |
| `docker rm` | Removes a container. |
| `docker rmi` | Removes an image. |
| `docker compose up` | Starts Compose services. |
| `docker compose down` | Stops and removes Compose containers and network. |
| `docker compose ps` | Shows Compose service status. |
| `docker compose logs` | Displays service logs. |

---

## 19. Security Checklist

Before pushing the project to GitHub:

- [ ] Ensure `server/.env` is not committed.
- [ ] Ensure MongoDB credentials are private.
- [ ] Ensure JWT secrets are private.
- [ ] Ensure `.env` is included in `.dockerignore`.
- [ ] Use placeholder values in `.env.example`.
- [ ] Check Git status before committing.

---

## 20. Final Result

After Dockerizing the backend and integrating it with Docker Compose:

- Frontend runs inside an Nginx container.
- Backend runs inside a Node.js container.
- Backend connects to MongoDB Atlas.
- Frontend and backend communicate through Docker networking.
- Automatic order delivery runs as part of the backend.
- Docker Compose manages both services.

### Application URLs

Frontend:

http://localhost:8080

Backend:

http://localhost:3000

Backend API root response:

`Online Food Ordering API is running!`

---

**Next Learning Topic:** Docker Networking in Detail.
