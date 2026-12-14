FROM node:20-alpine
WORKDIR /app
COPY package.json server.js test.js ./
RUN npm test
EXPOSE 3000
CMD ["npm", "start"]
