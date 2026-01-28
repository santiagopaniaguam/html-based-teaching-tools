#!/bin/bash

# Word Explorer Production Server Startup Script
# Uses Gunicorn as a production WSGI server

echo "=========================================="
echo "Word Explorer - Production Server"
echo "=========================================="

# Check if gunicorn is installed
if ! command -v gunicorn &> /dev/null; then
    echo "Error: Gunicorn not found. Installing dependencies..."
    pip3 install -r requirements.txt
fi

# Set environment variables for production
export FLASK_ENV=production

# Start Gunicorn with optimized settings
# --workers: Number of worker processes (2-4 x CPU cores recommended)
# --bind: Host and port to bind to
# --timeout: Worker timeout in seconds
# --access-logfile: Access log location
# --error-logfile: Error log location
# --log-level: Logging level

gunicorn \
    --workers 4 \
    --bind 127.0.0.1:5001 \
    --timeout 120 \
    --access-logfile - \
    --error-logfile - \
    --log-level info \
    'server:app'
