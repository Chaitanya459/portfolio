# GitHub Repository Setup

Your project is now ready to be pushed to GitHub!

## Steps to Push to GitHub:

### 1. Create a New Repository on GitHub
- Go to https://github.com/new
- Repository name: `portfolio` (or any name you prefer)
- Description: "Modern portfolio website built with React, TypeScript, and Vite"
- Choose **Public** or **Private**
- **DO NOT** initialize with README, .gitignore, or license (we already have these)
- Click "Create repository"

### 2. Connect and Push Your Code

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Rename branch to main (if needed)
git branch -M main

# Push your code
git push -u origin main
```

### 3. Alternative: Using SSH (if you have SSH keys set up)

```bash
git remote add origin git@github.com:YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

## What's Included:

✅ All source code (React components, TypeScript files)
✅ Configuration files (Vite, TypeScript, Tailwind)
✅ Public assets (images, resume PDF)
✅ Build configuration
✅ Vercel deployment config
✅ .gitignore (excludes node_modules, dist, etc.)

## Next Steps After Pushing:

1. **Update README.md** with project description
2. **Add topics/tags** on GitHub (react, typescript, portfolio, vite)
3. **Enable GitHub Pages** (optional) if you want to host it there
4. **Deploy to Vercel** using the GitHub integration

## Quick Commands Reference:

```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull
```

