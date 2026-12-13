# 03 - Docker Commands Reference

## Project: Online Food Ordering System

This document contains the important Docker and Docker Compose commands used to manage our Online Food Ordering System.

Our project contains two services:

1. Frontend - HTML, CSS, JavaScript (Nginx).
2. Backend - Node.js, Express.js, MongoDB Atlas.

### Application Ports

| Service | Port | URL |
|---|---:|---|
| Frontend | 8080 | http://localhost:8080 |
| Backend | 3000 | http://localhost:3000 |

---

# 1. BUILD COMMANDS

Build commands are used to create Docker images from Dockerfiles.

### Build Frontend Image

```powershell
docker build -t food-ordering-frontend ./client
```

**Purpose:**
- Builds the frontend Docker image.
- Uses the Dockerfile inside the client directory.
- Names the image `food-ordering-frontend`.

### Build Backend Image

```powershell
docker build -t food-ordering-backend ./server
```

**Purpose:**
- Builds the backend Docker image.
- Uses the Dockerfile inside the server directory.
- Names the image `food-ordering-backend`.

### Build Both Services Using Docker Compose

```powershell
docker compose build
```

**Purpose:**
Builds all images defined in docker-compose.yml.

### Rebuild and Start Both Services

```powershell
docker compose up --build -d
```

**Purpose:**
- Builds or rebuilds the images.
- Creates containers if necessary.
- Starts frontend and backend.
- Runs containers in the background.

**When to use:**
Whenever you make changes to a Dockerfile, application code that must be copied into an image, or other build-time configuration.

---

# 2. START COMMANDS

These commands start our Docker containers.

### Start Complete Project

```powershell
docker compose up -d
```

**Purpose:**
Starts frontend and backend services in the background.

### Start Complete Project With Build

```powershell
docker compose up --build -d
```

**Purpose:**
Builds images and starts all services.

### Start Only Frontend

```powershell
docker compose up -d frontend
```

**Purpose:**
Starts only the frontend service.

### Start Only Backend

```powershell
docker compose up -d backend
```

**Purpose:**
Starts only the backend service.

### Start Previously Stopped Containers

```powershell
docker compose start
```

**Purpose:**
Starts existing stopped Compose containers without rebuilding images.

---

# 3. STOP COMMANDS

These commands stop running containers.

### Stop Complete Project

```powershell
docker compose stop
```

**Purpose:**
Stops both frontend and backend containers.

Containers remain available in stopped state.

### Stop Only Frontend

```powershell
docker compose stop frontend
```

**Purpose:**
Stops only the frontend container.

### Stop Only Backend

```powershell
docker compose stop backend
```

**Purpose:**
Stops only the backend container.

---

# 4. RESTART COMMANDS

These commands restart existing containers.

### Restart Complete Project

```powershell
docker compose restart
```

**Purpose:**
Restarts all Compose services.

### Restart Only Frontend

```powershell
docker compose restart frontend
```

### Restart Only Backend

```powershell
docker compose restart backend
```

**Purpose:**
Restarts the selected service without rebuilding its image.

---

# 5. CHECK STATUS COMMANDS

These commands help us check whether our containers are running.

### Check Running Containers

```powershell
docker ps
```

**Purpose:**
Displays currently running containers.

### Check All Containers

```powershell
docker ps -a
```

**Purpose:**
Displays running and stopped containers.

### Check Docker Compose Services

```powershell
docker compose ps
```

**Purpose:**
Displays the status of frontend and backend services.

### Check Docker Images

```powershell
docker images
```

**Purpose:**
Displays all locally available Docker images.

---

# 6. LOG COMMANDS

Logs help us identify errors and monitor application activity.

### Show All Service Logs

```powershell
docker compose logs
```

**Purpose:**
Displays logs from frontend and backend.

### Show Backend Logs

```powershell
docker compose logs backend
```

**Purpose:**
Displays backend application logs.

### Show Frontend Logs

```powershell
docker compose logs frontend
```

**Purpose:**
Displays frontend Nginx logs.

### Follow Backend Logs Continuously

```powershell
docker compose logs -f backend
```

**Purpose:**
Continuously displays new backend logs.

Press `Ctrl + C` to stop following logs. The container continues running.

### Follow Frontend Logs Continuously

```powershell
docker compose logs -f frontend
```

---

# 7. REMOVE COMMANDS

These commands remove Docker containers and resources.

### Stop and Remove Complete Project

```powershell
docker compose down
```

**Purpose:**
- Stops frontend and backend.
- Removes their containers.
- Removes the default Compose network.

Images are not normally removed.

### Remove Containers and Images

```powershell
docker compose down --rmi all
```

**Purpose:**
Stops and removes containers, the default network and images used by the Compose project.

Use carefully because images will need to be built or downloaded again.

### Remove a Specific Container

```powershell
docker rm -f food-backend
```

**Purpose:**
Forcefully stops and removes the backend container.

### Remove a Specific Image

```powershell
docker rmi food-ordering-backend
```

**Purpose:**
Removes the backend image if no remaining container is using it.

---

# 8. OTHER USEFUL COMMANDS

### Check Docker Version

```powershell
docker --version
```

### Check Docker Compose Version

```powershell
docker compose version
```

### Check Docker System Information

```powershell
docker info
```

### Validate Docker Compose Configuration

```powershell
docker compose config
```

**Purpose:**
Checks and displays the resolved Compose configuration.

Warning: The output may contain environment secrets. Do not share it publicly.

### Execute a Command Inside Backend Container

```powershell
docker exec -it food-backend sh
```

**Purpose:**
Opens a shell inside the running backend container.

Type `exit` to leave the shell.

---

# 9. DAILY COMMAND WORKFLOW

These are the commands we will regularly use in our project.

## A. First Time: Build and Start

```powershell
docker compose up --build -d
```

Builds images and starts frontend and backend.

## B. Normal Start: Containers Already Exist

```powershell
docker compose start
```

Starts previously stopped containers.

## C. Check Container Status

```powershell
docker compose ps
```

Checks whether both services are running.

## D. Check Backend Logs

```powershell
docker compose logs -f backend
```

Monitors backend logs.

## E. After Application Code Changes

```powershell
docker compose up --build -d
```

Rebuilds the images and starts the services.

## F. Stop Project

```powershell
docker compose stop
```

Stops all services but keeps their containers.

## G. Start Project Again

```powershell
docker compose start
```

Starts the stopped services again.

## H. Completely Stop and Remove Containers

```powershell
docker compose down
```

Removes containers and the default network.

---

# 10. IMPORTANT DIFFERENCES

| Command | What it does |
|---|---|
| `docker compose build` | Builds images only. |
| `docker compose up` | Creates and starts services. |
| `docker compose up --build -d` | Builds and starts services in background. |
| `docker compose start` | Starts existing stopped containers. |
| `docker compose stop` | Stops containers without removing them. |
| `docker compose restart` | Restarts existing containers. |
| `docker compose down` | Stops and removes containers and network. |
| `docker compose ps` | Checks service status. |
| `docker compose logs` | Displays service logs. |

---

# 11. QUICK REFERENCE

| Requirement | Command |
|---|---|
| Build project | `docker compose build` |
| Build and start | `docker compose up --build -d` |
| Start project | `docker compose start` |
| Stop project | `docker compose stop` |
| Restart project | `docker compose restart` |
| Remove containers | `docker compose down` |
| Check status | `docker compose ps` |
| Check all containers | `docker ps -a` |
| Check images | `docker images` |
| Backend logs | `docker compose logs backend` |
| Frontend logs | `docker compose logs frontend` |
| Follow backend logs | `docker compose logs -f backend` |
| Validate configuration | `docker compose config` |

---

# 12. LEARNING CHECKLIST

- [ ] Understand image building.
- [ ] Understand starting containers.
- [ ] Understand stopping containers.
- [ ] Understand restarting containers.
- [ ] Understand checking container status.
- [ ] Understand reading logs.
- [ ] Understand removing containers.
- [ ] Practise the daily Docker workflow.

**Next Topic:** Docker Networking and Container Communication.