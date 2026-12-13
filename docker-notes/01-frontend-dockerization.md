# Dockerization – Online Food Ordering System

## 1. Frontend Dockerization

### Objective

To containerize the frontend of the Online Food Ordering System using Docker and Nginx.

The frontend is developed using:
- HTML
- CSS
- JavaScript

Nginx is used as the web server to serve the frontend files.

---

## 2. Frontend Dockerfile

**File location:** `client/Dockerfile`

```dockerfile
# Use Nginx Alpine as the base image
FROM nginx:alpine

# Copy frontend files into Nginx web directory
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80
```

### Explanation

| Instruction | Description |
|---|---|
| FROM | Selects the base image. |
| COPY | Copies frontend files into the Nginx web directory. |
| EXPOSE | Documents the port used by the container. |

---

## 3. Docker Commands

### Command 1: Navigate to the project directory

```powershell
cd E:\Project\ONLINE_FOOD_ORDERING_SYSTEM
```

**Purpose:** Moves PowerShell into the project root directory.

### Command 2: Build the frontend Docker image

```powershell
docker build -t food-ordering-frontend ./client
```

**Purpose:** Builds a Docker image using the Dockerfile inside the client folder.

- `docker build`: Builds an image.
- `-t`: Assigns a name to the image.
- `food-ordering-frontend`: Image name.
- `./client`: Build context.

### Command 3: Run the frontend container

```powershell
docker run -d -p 8080:80 --name food-frontend food-ordering-frontend
```

**Purpose:** Creates and starts a container from the frontend image.

- `docker run`: Creates and starts a container.
- `-d`: Runs in the background.
- `-p 8080:80`: Maps host port 8080 to container port 80.
- `--name`: Assigns a container name.
- `food-ordering-frontend`: Image name.

### Command 4: Check running containers

```powershell
docker ps
```

**Purpose:** Displays currently running containers.

### Command 5: Open the frontend

```text
http://localhost:8080
```

**Purpose:** Opens the frontend served by the Nginx container.

---

## 4. Expected Result

| Item | Result |
|---|---|
| Docker image | food-ordering-frontend |
| Container name | food-frontend |
| Web server | Nginx |
| Host port | 8080 |
| Container port | 80 |
| Container status | Running |

---

## 5. Important Concepts Learned

1. **Dockerfile:** A file containing instructions to build an image.
2. **Docker Image:** A template used to create containers.
3. **Docker Container:** A running instance of an image.
4. **Port Mapping:** Connects a port on the host machine to a port inside the container.
5. **Nginx:** A web server that serves static frontend files.
6. **Detached Mode:** Runs a container in the background.

---

## 6. Current Progress

- [x] Docker Desktop installed.
- [x] Docker environment verified.
- [x] Frontend Dockerfile created.
- [x] Frontend Docker image built.
- [x] Frontend container started.
- [x] Container status verified using `docker ps`.
- [ ] Frontend API connectivity configured.
- [ ] Backend Dockerization.
- [ ] Docker Compose configuration.
