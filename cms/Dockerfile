FROM node:20-alpine
RUN apk add --no-cache python3 make g++

RUN addgroup -g 1001 -S strapi && adduser -S strapi -u 1001 -G strapi

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY --chown=strapi:strapi . .

ENV NODE_ENV=production
ENV APP_KEYS=build-placeholder
ENV API_TOKEN_SALT=build-placeholder
ENV ADMIN_JWT_SECRET=build-placeholder
ENV JWT_SECRET=build-placeholder
ENV NODE_OPTIONS=--max-old-space-size=1536
RUN npm run build

RUN mkdir -p /app/database/migrations && chown -R strapi:strapi /app

USER strapi

EXPOSE 1337
CMD ["npm", "run", "start"]
