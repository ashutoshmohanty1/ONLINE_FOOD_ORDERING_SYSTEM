
# Step 1: Use Nginx as the base image
FROM nginx:alpine

# Step 2: Copy frontend files into Nginx
COPY . /usr/share/nginx/html

# Copies our custom Nginx configuration into the Nginx container.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Step 3: Expose port 80
EXPOSE 80
