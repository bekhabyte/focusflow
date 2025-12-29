# FocusFlow Deployment Guide

## Deployment Options

FocusFlow is a static site that can be deployed to various hosting platforms. Since it uses only localStorage for data persistence, no backend is required.

## Recommended Platforms

### 1. Vercel (Recommended)

**Why Vercel:**
- Automatic deployments from Git
- Free SSL certificates
- Excellent performance
- Zero configuration needed

**Steps:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel auto-detects Vite configuration
5. Deploy!

**Custom Domain:**
```bash
vercel domains add yourdomain.com
```

### 2. Netlify

**Why Netlify:**
- Simple drag-and-drop deployment
- Free SSL certificates
- Great for static sites

**Steps:**
1. Build the project:
   ```bash
   npm run build
   ```
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to deploy
4. Or connect to Git for automatic deployments

**Build Settings:**
- Build command: `npm run build`
- Publish directory: `dist`

### 3. GitHub Pages

**Why GitHub Pages:**
- Free hosting
- Integrated with GitHub

**Steps:**
1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```
2. Add to package.json scripts:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
3. Update vite.config.ts:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```

### 4. Cloudflare Pages

**Why Cloudflare:**
- Fast global CDN
- Free SSL
- Good performance

**Steps:**
1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect to Git repository
3. Set build command: `npm run build`
4. Set build output: `dist`
5. Deploy!

### 5. Firebase Hosting

**Why Firebase:**
- Fast global CDN
- Good for future backend integration
- Free tier available

**Steps:**
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. Login:
   ```bash
   firebase login
   ```
3. Initialize:
   ```bash
   firebase init hosting
   ```
4. Build:
   ```bash
   npm run build
   ```
5. Deploy:
   ```bash
   firebase deploy
   ```

**firebase.json:**
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

## Build for Production

Before deploying, always build and test:

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Environment Variables

Currently, FocusFlow doesn't require environment variables. However, for future features (like cloud sync), you can use:

**.env.production:**
```
VITE_API_URL=https://api.yourbackend.com
VITE_FIREBASE_API_KEY=your-key
```

**Accessing in code:**
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Performance Optimization

### Enable Compression

Most hosting platforms enable gzip/brotli compression by default. Verify with:
```bash
curl -H "Accept-Encoding: gzip" -I https://yoursite.com
```

### Cache Control

Set cache headers for static assets (usually automatic on hosting platforms):
```
Cache-Control: public, max-age=31536000, immutable
```

### PWA (Future Enhancement)

To make FocusFlow a Progressive Web App:
1. Add service worker
2. Create manifest.json
3. Enable offline functionality

## Custom Domain

Most platforms allow custom domains:

1. Add domain in hosting platform dashboard
2. Update DNS records:
   ```
   Type: A or CNAME
   Name: @ or www
   Value: (provided by hosting platform)
   ```
3. Wait for DNS propagation (up to 24 hours)

## SSL Certificate

All recommended platforms provide free SSL certificates automatically via Let's Encrypt.

## Monitoring

Consider adding:
- **Google Analytics** for usage tracking
- **Sentry** for error monitoring
- **Lighthouse CI** for performance monitoring

## Rollback

If deployment fails:
- **Vercel/Netlify**: Rollback from dashboard
- **GitHub Pages**: Revert commit and redeploy
- **Firebase**: `firebase hosting:rollback`

## Continuous Deployment

Set up automatic deployments on Git push:

1. Connect repository to hosting platform
2. Configure build settings
3. Every push to main branch triggers deployment
4. Preview deployments for pull requests

## Testing Production Build

Before deploying, test production build locally:

```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` and test:
- All features work
- No console errors
- Dark mode works
- localStorage persists
- Responsive design works

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `rm -rf dist`
- Check Node version: `node -v` (should be 18+)

### Blank Page After Deploy
- Check browser console for errors
- Verify base path in vite.config.ts
- Check build output in `dist` folder

### Assets Not Loading
- Verify base URL configuration
- Check CORS settings
- Verify asset paths are relative

## Cost

All recommended platforms offer generous free tiers:
- **Vercel**: 100GB bandwidth/month free
- **Netlify**: 100GB bandwidth/month free
- **GitHub Pages**: Unlimited for public repos
- **Cloudflare Pages**: Unlimited requests free
- **Firebase**: 10GB storage, 360MB/day transfer free

## Security

Since FocusFlow is client-side only:
- No server-side vulnerabilities
- No database security concerns
- All data stored in user's browser
- HTTPS automatically enabled

## Future Backend Integration

When adding cloud sync:
1. Set up backend (Firebase, Supabase, etc.)
2. Add authentication
3. Implement data sync logic
4. Update deployment to include environment variables

## Support

For deployment issues:
- Check platform-specific documentation
- Review build logs
- Test locally first
- Open an issue on GitHub

---

**Remember:** FocusFlow is designed to be simple to deploy. Most platforms will auto-detect the Vite configuration and deploy with zero configuration needed!
