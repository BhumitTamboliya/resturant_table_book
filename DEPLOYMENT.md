# SmartDine - Deployment Guide

This guide provides step-by-step instructions for deploying the SmartDine application to various hosting platforms.

## 📋 Prerequisites

Before deploying, ensure you have:
- Completed development and testing
- Built the production version successfully
- All dependencies installed
- Git repository initialized (for GitHub Pages)

## 🔥 Firebase Hosting Deployment

Firebase Hosting provides fast and secure hosting for web applications.

### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase

```bash
firebase login
```

This will open a browser window for authentication.

### Step 3: Initialize Firebase

```bash
firebase init hosting
```

When prompted:
- Select "Use an existing project" or "Create a new project"
- Set public directory to: `dist/smart-dine/browser`
- Configure as single-page app: **Yes**
- Set up automatic builds with GitHub: **No** (optional)
- Don't overwrite index.html: **No**

### Step 4: Build the Project

```bash
npm run build:prod
```

Or:
```bash
ng build --configuration production
```

### Step 5: Deploy to Firebase

```bash
firebase deploy
```

Your app will be deployed to: `https://your-project-id.web.app`

### Step 6: View Your App

```bash
firebase open hosting:site
```

## 🐙 GitHub Pages Deployment

GitHub Pages provides free hosting for static websites.

### Step 1: Install Angular GitHub Pages Tool

```bash
npm install -g angular-cli-ghpages
```

### Step 2: Create GitHub Repository

1. Create a new repository on GitHub named `SmartDine`
2. Initialize git in your project (if not already done):

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/SmartDine.git
git push -u origin main
```

### Step 3: Build with Base Href

```bash
ng build --configuration production --base-href "https://yourusername.github.io/SmartDine/"
```

Replace `yourusername` with your actual GitHub username.

### Step 4: Deploy to GitHub Pages

```bash
npx angular-cli-ghpages --dir=dist/smart-dine/browser
```

Or use the shorthand:
```bash
ngh --dir=dist/smart-dine/browser
```

### Step 5: Access Your App

Your app will be available at: `https://yourusername.github.io/SmartDine/`

## 🌐 Netlify Deployment

Netlify offers continuous deployment from Git repositories.

### Method 1: Drag and Drop

1. Build the project:
```bash
npm run build:prod
```

2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist/smart-dine/browser` folder
4. Your site will be deployed instantly

### Method 2: Git Integration

1. Push your code to GitHub/GitLab/Bitbucket
2. Login to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Choose your repository
5. Configure build settings:
   - **Build command**: `npm run build:prod`
   - **Publish directory**: `dist/smart-dine/browser`
6. Click "Deploy site"

### Step 3: Configure Redirects

Create `netlify.toml` in project root:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🔷 Vercel Deployment

Vercel provides zero-configuration deployment for Angular apps.

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
vercel
```

Follow the prompts:
- Set up and deploy: **Yes**
- Which scope: Choose your account
- Link to existing project: **No**
- Project name: `smartdine`
- Directory: `./`
- Override settings: **Yes**
- Build command: `npm run build:prod`
- Output directory: `dist/smart-dine/browser`

### Step 4: Production Deployment

```bash
vercel --prod
```

## 🐳 Docker Deployment

Deploy using Docker containers.

### Step 1: Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Stage 1: Build
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build:prod

# Stage 2: Serve
FROM nginx:alpine
COPY --from=build /app/dist/smart-dine/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Step 2: Create nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Step 3: Build Docker Image

```bash
docker build -t smartdine .
```

### Step 4: Run Container

```bash
docker run -d -p 8080:80 smartdine
```

Access at: `http://localhost:8080`

## 🔧 Post-Deployment Configuration

### Update API Endpoints

If using a real backend, update service URLs in:
- `src/app/services/menu.service.ts`
- `src/app/services/auth.service.ts`
- `src/app/services/feedback.service.ts`

### Environment Variables

For production, use environment files:

1. Create `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api-url.com/api'
};
```

2. Update services to use environment variables:
```typescript
import { environment } from '../../environments/environment';

private apiUrl = environment.apiUrl;
```

## 🔍 Troubleshooting

### Issue: 404 on Page Refresh

**Solution**: Configure server for SPA routing
- Firebase: Already configured in `firebase.json`
- Netlify: Add `_redirects` file or `netlify.toml`
- GitHub Pages: Use hash routing or configure 404.html

### Issue: Assets Not Loading

**Solution**: Check base href in build command
```bash
ng build --base-href "/your-app-name/"
```

### Issue: Large Bundle Size

**Solution**: Enable production optimizations
```bash
ng build --configuration production --optimization=true
```

## 📊 Performance Optimization

### Enable Compression

Most hosting platforms enable gzip automatically. For custom servers:

```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

### Add Caching Headers

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### Lazy Loading

Already implemented in `app.routes.ts` using `loadComponent`.

## 🔒 Security Headers

Add security headers in hosting configuration:

```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## 📈 Monitoring

### Firebase Analytics

Add Firebase Analytics to track usage:

```bash
npm install firebase
```

### Google Analytics

Add Google Analytics to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## ✅ Deployment Checklist

- [ ] All tests passing
- [ ] Production build successful
- [ ] Environment variables configured
- [ ] API endpoints updated
- [ ] Assets optimized
- [ ] Security headers configured
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (optional)
- [ ] Analytics setup (optional)
- [ ] Error monitoring setup (optional)

## 🎉 Success!

Your SmartDine application is now deployed and accessible to users worldwide!

For any deployment issues, refer to the specific platform's documentation or contact support.
