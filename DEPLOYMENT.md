# Deployment to Vercel

## Prerequisites
- Vercel account (sign up at https://vercel.com)
- Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Steps

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from project root**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Link to existing project or create new
   - Confirm project settings
   - Deploy

5. **For production deployment**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Go to** https://vercel.com/new

2. **Import your Git repository**:
   - Connect your GitHub/GitLab/Bitbucket account
   - Select the Portfolio repository

3. **Configure Project Settings**:
   - **Framework Preset**: Vite
   - **Root Directory**: Leave as root (or set to `./client` if needed)
   - **Build Command**: `cd client && npm install && npm run build`
   - **Output Directory**: `client/dist`
   - **Install Command**: `cd client && npm install`

4. **Add Environment Variables** (if needed):
   - Go to Project Settings → Environment Variables
   - Add any required variables

5. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete

## Configuration

The project is configured with:
- **Build Command**: Builds the React app in the `client` directory
- **Output Directory**: `client/dist` (Vite build output)
- **Framework**: Vite (automatically detected)
- **SPA Routing**: Configured with rewrites to handle client-side routing

## Post-Deployment

After deployment:
1. Your site will be available at `https://your-project-name.vercel.app`
2. You can add a custom domain in Project Settings → Domains
3. Each push to main branch will trigger automatic deployments

## Troubleshooting

- **Build fails**: Check that all dependencies are in `client/package.json`
- **404 errors**: Ensure `vercel.json` rewrites are configured correctly
- **Assets not loading**: Verify paths in `vite.config.ts` are correct

