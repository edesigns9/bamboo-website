---
description: How to deploy this project to GitHub and Vercel
---

# Deploying to GitHub and Vercel

Follow these steps to host your Bamboo Furniture website.

## 1. Initialize Git and Commit Changes

Open your terminal in the project directory (`c:\Users\hp\Desktop\bamboo-website`) and run:

```bash
# Initialize a new git repository
git init

# Add all files to staging
git add .

# Commit the files
git commit -m "Initial commit of Bamboo Furniture website"
```

## 2. Create a GitHub Repository

1.  Go to [GitHub.com](https://github.com) and sign in.
2.  Click the **+** icon in the top right and select **New repository**.
3.  Name it `bamboo-website` (or whatever you prefer).
4.  Make it **Public** (or Private).
5.  **Do not** initialize with README, .gitignore, or license (we already have our files).
6.  Click **Create repository**.

## 3. Push to GitHub

Copy the commands shown on the "Quick setup" page under "…or push an existing repository from the command line". They will look like this (replace `YOUR_USERNAME` with your actual GitHub username):

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bamboo-website.git
git push -u origin main
```

## 4. Deploy to Vercel

1.  Go to [Vercel.com](https://vercel.com) and sign up/log in with GitHub.
2.  On your dashboard, click **Add New...** > **Project**.
3.  In the "Import Git Repository" section, find your `bamboo-website` repo and click **Import**.
4.  Vercel will detect it's a static site. You can leave the build settings as default.
5.  Click **Deploy**.

## 5. Success!

Vercel will build your site and give you a live URL (e.g., `bamboo-website.vercel.app`).
