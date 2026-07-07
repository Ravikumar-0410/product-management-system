# StockFlow: Simple Product Management System

StockFlow is a production-ready, clean architecture Product Management System. It features a high-performance **Node.js + Express (TypeScript)** backend synced with a local **MongoDB** database, and a highly responsive, glassmorphic **React (Vite + TypeScript + Tailwind CSS)** dashboard.

---

## 🏗️ Architectural Overview

This project is built following **Clean Architecture and Separation of Concerns**:

- **Decoupled Backend Structure:**
  - **Models Layer:** Defines strict schemas, data formats (e.g. uppercase product codes), and validations using Mongoose.
  - **Controllers Layer:** Orchestrates CRUD handlers, processes query sorting, and returns standardized JSON.
  - **Routes Layer:** Maps REST endpoints directly to handlers and binds validation stages.
  - **Middleware Layer:** Protects resources, validates request payloads, and formats database/validation exceptions globally.
- **Modern Responsive Frontend:**
  - **Vite Bundler:** Lightning-fast HMR and compile speeds.
  - **Custom React Hooks:** Encapsulates API fetch, loaders, error logs, and instant optimistic state synchronization.
  - **Tailwind CSS v4 Engine:** Optimized CSS-first engine using custom utility styles and animations.
  - **Glassmorphic UI Design:** Harmonious dark/light mode toggle with modern color palettes and micro-animations.

---

## 🛠️ Step-by-Step Setup

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or higher recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (running locally on `mongodb://localhost:27017`)
- [MongoDB Compass](https://www.mongodb.com/try/download/compass) (optional, for visual inspections)

---

### 1. Backend Service Setup

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Set up the environment variables:
   - Duplicate the `.env.example` file and name it `.env`:
     ```bash
     copy .env.example .env
     ```
   - Verify the configurations:
     - `PORT=5000`
     - `MONGODB_URI=mongodb://localhost:27017/product_db` (defaults to local MongoDB instance)
4. Start the backend in development hot-reload mode:
   ```bash
   npm run dev
   ```
   *The server should report: `🚀 Server running on port 5000` and `📡 MongoDB Connected`.*

---

### 2. Frontend Application Setup

1. Open a second terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Click the link in the terminal (usually `http://localhost:5173`) to open the StockFlow Dashboard.

---

## 🔍 MongoDB Compass Integration Guide

To verify real-time CRUD actions and database syncing:

1. Launch **MongoDB Compass** on your system.
2. In the "New Connection" screen, enter the URI:
   ```text
   mongodb://localhost:27017
   ```
3. Click **Connect**.
4. In the left navigation sidebar or database tab, look for **`product_db`**.
5. Click **`product_db`** to reveal the **`products`** collection.
6. Trigger CRUD operations from the StockFlow dashboard:
   - **Create:** Click "New Product" on the frontend, enter details, and hit Save. Refresh the collection in Compass, and you'll find the document with lowercase code transformed to uppercase (e.g. `PROD-101`) and automatic timestamps.
   - **Update:** Edit a product price or name on the UI. The Mongoose validation and controller update the MongoDB document instantly.
   - **Delete:** Remove a product on the UI. Inspect Compass, and the document is removed from the collection.
