FROM node:26-slim AS build
WORKDIR /site
COPY package.json pnpm-lock.yaml .npmrc ./
# The pnpm version lives in package.json only.
RUN npm install --global "$(node -p "require('./package.json').packageManager")"
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
# Packages with compiled code cannot be bundled: only they are installed next to the build.
RUN mkdir /modules && cp package.json pnpm-lock.yaml .npmrc /modules/ \
	&& cd /modules && pnpm install --prod --frozen-lockfile

FROM node:26-slim
ENV NODE_ENV=production
# For Tools → Git.
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates \
	&& rm -rf /var/lib/apt/lists/* \
	&& git config --system safe.directory /site
# The largest upload. A container in assets/*.yaml can allow less, not more.
ENV BODY_SIZE_LIMIT=100M
COPY --from=build /site/build /app/build
COPY --from=build /site/package.json /app/
COPY --from=build /modules/node_modules /app/node_modules
# The project is mounted here: content, blueprints, data, .git.
WORKDIR /site
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --start-interval=1s \
	CMD ["node", "-e", "fetch('http://127.0.0.1:3000/').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "/app/build"]
