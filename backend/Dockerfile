FROM node:22-bookworm-slim

ENV NODE_ENV=production \
    PORT=10000 \
    JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64 \
    JAVA_COMPILER=/usr/bin/javac \
    JAVA_EXECUTABLE=/usr/bin/java \
    CPP_COMPILER=/usr/bin/g++ \
    PYTHON_EXECUTABLE=/usr/bin/python3

# Install compilers and runtimes required by the coding-practice service.
# Build tools are also needed for native Node modules such as sqlite3.
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       ca-certificates \
       openjdk-17-jdk-headless \
       build-essential \
       python3 \
       libsqlite3-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

# The API and its SQLite data directory are writable by the unprivileged user.
RUN groupadd --system app \
    && useradd --system --gid app --home-dir /home/app --create-home app \
    && mkdir -p /app/data \
    && chown -R app:app /app /home/app

USER app

EXPOSE 10000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 10000) + '/api/health/runtime').then(r => { if (!r.ok) process.exit(1) }).catch(() => process.exit(1))"

CMD ["node", "server.js"]
