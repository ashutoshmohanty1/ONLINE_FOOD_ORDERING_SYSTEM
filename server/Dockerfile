
# Step 1: Use Node.js Alpine base image
FROM node:22-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package files
COPY package*.json ./

# Step 4: Install production dependencies
RUN npm ci --omit=dev

# Step 5: Copy backend source code
COPY . .

# Step 6: Expose backend port
EXPOSE 3000

# Step 7: Start backend server
CMD ["npm", "start"]
