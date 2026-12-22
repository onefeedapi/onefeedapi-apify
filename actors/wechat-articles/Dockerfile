FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund && chown node:node /app
COPY --chown=node:node core.mjs native.mjs wechat.mjs main.mjs spec.json ./
USER node
CMD ["node","main.mjs"]
