FROM node:18-alpine AS builder
WORKDIR /app

COPY TCG-API/tcg-frontend/package.json TCG-API/tcg-frontend/package-lock.json ./
RUN npm ci

COPY TCG-API/tcg-frontend/public ./public
COPY TCG-API/tcg-frontend/src ./src

# Served under /tcg/ ; the app calls ${PUBLIC_URL}/api
ARG PUBLIC_URL=/tcg
ENV PUBLIC_URL=$PUBLIC_URL
RUN npm run build


FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html/tcg
COPY TCG-API/tcg-frontend/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:3000/health || exit 1
CMD ["nginx", "-g", "daemon off;"]
