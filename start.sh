#!/bin/bash
echo "Starting BiasAudit AI Application..."

echo "Building and starting backend services..."
docker-compose up -d --build

echo "Starting frontend..."
cd frontend
npm install
npm run dev
