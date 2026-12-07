FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 DB_PATH=/app/tcg_unified.db
WORKDIR /app

COPY TCG-API/tcg-backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY TCG-API/tcg-backend/main.py .
# Read-only data: owned by root, readable by everyone, the app opens it with mode=ro
COPY --chmod=0444 db_standardizer/tcg_unified.db .

RUN useradd --system --uid 10001 --no-create-home app
USER app

EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health', timeout=4)"

# --proxy-headers: trust X-Forwarded-For from nginx (only nginx can reach this port)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--proxy-headers", "--forwarded-allow-ips", "*"]
