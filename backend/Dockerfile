FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
COPY backend/package.json backend/package.json
COPY frontend/package.json frontend/package.json
COPY admin/package.json admin/package.json
COPY crawler/package.json crawler/package.json

RUN npm install

COPY . .

WORKDIR /app/backend

RUN npm run build

EXPOSE 4000

CMD ["npm", "run", "start"]
