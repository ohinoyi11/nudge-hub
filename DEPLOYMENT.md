# Deployment Guide: Nudge Innovation Hub (aaPanel)

This guide outlines the steps to deploy the application to a VPS using aaPanel.

## Prerequisites
- A VPS with **aaPanel** installed.
- **Node.js** manager installed in aaPanel (Required: Node.js >=20.9.0 for Next.js 16.1.1).
- Domain name pointed to your VPS IP.

## Method 1: Standard Deployment (Recommended)
This method builds the application directly on the server.

### 1. Prepare Source Code
1. Zip your project folder **excluding** the following:
   - `node_modules`
   - `.next`
   - `.git`
2. Keep all configuration files (`package.json`, `next.config.ts`, `tailwind.config.ts`, `.env`, etc.) and the `content` folder.

### 2. Upload to aaPanel
1. Login to aaPanel.
2. Go to **Files** and create a directory for your site (e.g., `/www/wwwroot/nudge-hub`).
3. Upload and unzip your project file in this directory.

### 3. Create Node Project
1. Go to **Website** > **Node Project**.
2. Click **Add Node Project**.
3. Fill in the details:
   - **Project Directory**: Select the folder you uploaded to (e.g., `/www/wwwroot/nudge-hub`).
   - **Run Command**: `npm run start` (or select the `start` script).
   - **Port**: `3000` (or your preferred port).
   - **Domain**: Add your domain name (e.g., `nudgehub.com`).
4. **Before submitting**, you may need to install dependencies.
   - If aaPanel allows script execution before start, run `npm install` and then `npm run build`.
   - **Alternative**: Open the **Terminal** in aaPanel, navigate to the folder (`cd /www/wwwroot/nudge-hub`), and run:
     ```bash
     npm install
     npm run build
     ```
5. Once built, verify the project settings in "Node Project" and click **Submit/Start**.

### 4. Nginx Configuration (Automatic)
aaPanel usually handles the Nginx reverse proxy automatically. If not:
1. Go into the Project settings > **Configuration**.
2. Ensure it proxies requests to `http://127.0.0.1:3000`.

---

## Method 2: Standalone Build (Low RAM VPS)
If your VPS has low RAM (<1GB), build locally and upload the artifacts.

1. **Local Build**:
   Run `npm run build` on your local machine. This creates a `.next/standalone` folder.

2. **Prepare Files**:
   You need to upload specific files to your server.
   - Copy `.next/static` folder to `.next/standalone/.next/static`.
   - Copy `public` folder to `.next/standalone/public`.
   
   Zip the contents of `.next/standalone`.

3. **Upload & Run**:
   - Upload the zipped content to your server.
   - Project Directory: The folder containing `server.js`.
   - Run Command: `node server.js`.
   - Port: `3000`.

## Environment Variables
Ensure you create a `.env.production` file in the project root on the server if you have environment variables (e.g., API keys).
