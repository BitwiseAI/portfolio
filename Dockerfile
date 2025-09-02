# ---------- Build stage ----------
FROM node:18-alpine AS build
WORKDIR /app

# Install deps first (leverage Docker layer cache)
COPY package.json package-lock.json* ./
RUN npm ci || npm install

# Copy source and build
COPY . .
RUN npm run build

# ---------- Serve stage ----------
FROM nginx:alpine AS serve

# Remove default config and add our SPA config
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy production build
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80 and run nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
