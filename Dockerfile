FROM node:22-slim
WORKDIR /app
ENV MONGOMS_DISABLE_POSTINSTALL=1
RUN corepack enable

COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @workspace/api-server... build

ENV NODE_ENV=production
EXPOSE 8080
CMD ["node", "--enable-source-maps", "artifacts/api-server/dist/index.mjs"]
