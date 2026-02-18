#!/bin/bash

# Kill any existing process on port 5173
echo "Killing any existing process on port 5173..."
lsof -ti:5173 | xargs kill -9 2>/dev/null || true

# Start the frontend
echo "Starting frontend on port 5173..."
cd frontend && npm run dev 