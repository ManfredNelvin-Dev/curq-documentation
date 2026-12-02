# ==============================================================================
# CURQ Documentation - Production Container
# Builds Sphinx documentation from curq-docs and serves via Nginx
# ==============================================================================

FROM python:3.12-slim AS builder

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends make git && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

COPY . /app/

RUN git config --global --add safe.directory /app || true
RUN make prod || (make build-po && make html && make dutch)

FROM nginxinc/nginx-unprivileged:alpine

USER root
COPY --chown=101:101 nginx/default.conf /etc/nginx/conf.d/default.conf
RUN rm -rf /usr/share/nginx/html/* && chown -R 101:101 /usr/share/nginx/html
COPY --from=builder --chown=101:101 /app/_build/html /usr/share/nginx/html
USER 101

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:8000/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
