FROM node:24-alpine
# ZAHTEV 1: radni folder /app
COPY package*.json ./
RUN npm install
# ZAHTEV 1: kopirati ostatak projekta
# ZAHTEV 1: dokumentovati port 3000
CMD ["npm", "run", "dev"]
