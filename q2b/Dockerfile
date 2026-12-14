FROM node:20-alpine
WORKDIR /app
COPY package.json server.js test.js ./
ENV PORT=3000
ENV RELEASE_STAGE=q2b-release
EXPOSE 3000
CMD ["npm", "start"]
