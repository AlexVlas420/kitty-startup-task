FROM python:3.12-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends nginx \
    && rm -f /etc/nginx/sites-enabled/default \
    && rm -rf /var/lib/apt/lists/*

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/backend.py .
COPY nginx/backend.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["sh", "-c", "nginx && gunicorn --bind unix:/tmp/backend.sock --umask 000 backend:app"]
