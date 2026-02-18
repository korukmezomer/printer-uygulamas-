#!/bin/bash

echo "Starting Printer Management System..."

# Kill any existing processes
echo "Cleaning up existing processes..."
lsof -ti:5173 | xargs kill -9 2>/dev/null || true
lsof -ti:5190 | xargs kill -9 2>/dev/null || true

# Start backend in background
echo "Starting backend..."
cd backend/Api && dotnet run &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "Starting frontend on port 5173..."
cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Frontend will be available at: http://localhost:5173"
echo "Backend will be available at: http://localhost:5190"
echo ""
echo "Press Ctrl+C to stop both services"

# Wait for both processes
wait 