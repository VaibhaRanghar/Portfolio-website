FROM node:21-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN echo Dependencies Installed! ☑️

COPY . .

RUN npm run build

RUN echo Project Build done! ☑️



EXPOSE 3000

CMD ["npm", "run", "dev"]

