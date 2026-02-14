#!/bin/bash

echo "🚀 Fixyland - Production-Ready MERN Stack Setup"
echo "================================================"
echo ""

echo "📦 Installing Backend Dependencies..."
cd backend
npm install
echo "✅ Backend dependencies installed"
echo ""

echo "📦 Installing Frontend Dependencies..."
cd ..
npm install
echo "✅ Frontend dependencies installed"
echo ""

echo "📋 Setup Instructions:"
echo "====================="
echo ""
echo "1️⃣  Backend Configuration:"
echo "   - Copy backend/.env.example to backend/.env"
echo "   - Add your MongoDB URI"
echo "   - Add your Cloudinary credentials"
echo ""
echo "2️⃣  Frontend Configuration:"
echo "   - Copy .env.example to .env"
echo "   - Set VITE_API_BASE_URL=http://localhost:5000/api"
echo ""
echo "3️⃣  Start Development Servers:"
echo "   Terminal 1: cd backend && npm run dev"
echo "   Terminal 2: npm run dev"
echo ""
echo "✨ Open http://localhost:5173 in your browser!"
echo ""
