# Build stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY src/ src/
COPY public/ public/
COPY astro.config.mjs tsconfig.json ./

# The blog's posts (src/blog.ts), from the API: a remote ADD is fetched on every build, so this stage reruns exactly
# when the published posts changed. Without it the build a publish asks for would reuse its cached output.
ADD https://fineguide.ai/api/core/blog/posts?full=1&limit=1000 .blog-posts.json
# Where moved posts live now (src/pages/blog/moved.map.ts): the old addresses the site answers with a 301.
ADD https://fineguide.ai/api/core/blog/redirects .blog-redirects.json
# The MCP tools pages' numbers (src/pseo/mcp-tools/data.ts), from the API's daily snapshot: a new day's numbers rerun
# the build the API asks for after making them (ai-backoffice-api mcp-usage.service.ts).
ADD https://fineguide.ai/api/core/mcp-usage/data .mcp-usage.json

# The Voice AI index's data (src/pseo/voice-index/data.ts), from the API: fetched on every build like the posts,
# so a new day's results rerun this stage.
ADD https://fineguide.ai/api/core/voice-index/data .voice-index.json

RUN npm run build

# Production stage: plain Apache, no PHP. The whole site is static, the blog included
# (src/blog.ts; it was WordPress until 2026-10-21 — see apache/fineguide.conf).
FROM httpd:2.4

# curl for the Cloudflare cache purge after each deploy (docker/start.sh).
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates && rm -rf /var/lib/apt/lists/*

COPY apache/fineguide.conf /usr/local/apache2/conf/extra/fineguide.conf
RUN echo 'Include conf/extra/fineguide.conf' >> /usr/local/apache2/conf/httpd.conf

# Copy built static files from build stage to Apache document root
COPY --from=build /app/dist /usr/local/apache2/htdocs/

COPY docker/start.sh /usr/local/bin/start.sh

EXPOSE 80
CMD ["/usr/local/bin/start.sh"]
