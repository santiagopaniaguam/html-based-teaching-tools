#!/bin/bash

# Simple deployment script for pronunciation practice app

echo "🚀 Starting deployment..."

# Check if Python is installed
if command -v python3 &> /dev/null; then
    PYTHON_CMD=python3
elif command -v python &> /dev/null; then
    PYTHON_CMD=python
else
    echo "❌ Python is not installed. Please install Python first."
    exit 1
fi

# Get the script's directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "📂 Serving files from: $SCRIPT_DIR"
echo "🌐 Opening browser at: http://localhost:8888"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start a simple HTTP server
cd "$SCRIPT_DIR"
$PYTHON_CMD -m http.server 8888
