FROM node:20-alpine AS builder

WORKDIR /app

COPY frontend/package.json frontend/tsconfig.json ./
RUN npm install

COPY frontend/frontend.ts frontend/index.jade ./
RUN npm run build

FROM node:20-alpine

WORKDIR /app
ENV NODE_ENV=production

RUN apk add --no-cache nginx

COPY frontend/package.json ./
RUN npm install --omit=dev

COPY --from=builder /app/frontend.js ./
COPY frontend/index.jade ./
COPY nginx/frontend.conf /etc/nginx/http.d/default.conf

EXPOSE 80

CMD ["sh", "-c", "nginx && node frontend.js"]
