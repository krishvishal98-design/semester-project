# 🚀 Flowqit OS - Deployment Guide

I have prepared your project for production. Follow these steps to go live on a permanent URL.

## 1. Database (MongoDB Atlas)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster and get your **Connection String**.
3. Replace the `MONGODB_URI` in your production settings with this string.

## 2. Backend (Render.com)
1. Sign in to [Render](https://render.com).
2. Click **New +** > **Web Service**.
3. Connect your GitHub repository.
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `node server/index.js`
6. Add **Environment Variables**:
   - `MONGODB_URI`: (Your Atlas connection string)
   - `JWT_SECRET`: (A strong random string)
   - `PORT`: `5000`

## 3. Frontend (Vercel)
1. Sign in to [Vercel](https://vercel.com).
2. Click **Add New** > **Project**.
3. Connect your GitHub repository.
4. Vercel will auto-detect the Vite project.
5. Add **Environment Variables**:
   - `VITE_API_URL`: (The URL provided by Render, e.g., `https://your-backend.onrender.com/api`)
6. Click **Deploy**.

## 📄 Deployment Configuration Files Created
- `vercel.json`: Handles SPA routing for the frontend.
- `src/api/config.js`: Dynamically switches between Local and Production APIs.
- `package.json`: Updated with production build and start scripts.

---
**Current Temporary Preview:**
You can preview the frontend live at: [https://itchy-rice-double.loca.lt](https://itchy-rice-double.loca.lt)
*(Note: This is a temporary tunnel for review purposes)*
