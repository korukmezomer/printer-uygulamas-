#!/bin/bash

set -e

# Kill any existing process on port 5190
echo "Killing any existing process on port 5190..."
lsof -ti :5190 | xargs kill -9 2>/dev/null || true

# Resolve repository root based on this script's location
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$SCRIPT_DIR"
API_DIR="$PROJECT_ROOT/backend/Api"

if [ ! -d "$API_DIR" ]; then
  echo "Error: API directory not found at: $API_DIR"
  exit 1
fi

# Start the backend
echo "Starting backend from: $API_DIR"
cd "$API_DIR"
ASPNETCORE_URLS=http://localhost:5190 DOTNET_ENVIRONMENT=Development dotnet run