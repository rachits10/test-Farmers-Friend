# Deployment Guide
## Farmers Friend – Climate-Smart Crop Planner

This guide covers deploying the application to various platforms.

---

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended - 1-Click Deploy)

Vercel is the creator of Next.js and offers the best integration.

**Steps:**
1. Create account at https://vercel.com
2. Click "Add New Project"
3. Import your Git repository (or upload the project)
4. Vercel auto-detects Next.js settings
5. Click "Deploy"
6. Your app will be live in ~2 minutes

**Custom Domain:**
- Free `.vercel.app` subdomain provided
- Can add custom domain in project settings

**Cost:** Free tier available (sufficient for prototype)

---

### Option 2: Netlify

**Steps:**
1. Create account at https://netlify.com
2. Drag and drop the project folder to Netlify dashboard
3. Or connect via Git repository
4. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Click "Deploy"

**Cost:** Free tier available

---

### Option 3: Railway

**Steps:**
1. Create account at https://railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway auto-detects Next.js
5. Environment variables: None needed
6. Deploy

**Cost:** Free $5 credit/month (resets monthly)

---

## 💻 Self-Hosting Options

### Option 1: VPS / Cloud Server (DigitalOcean, AWS EC2, etc.)

**Requirements:**
- Ubuntu 20.04+ or similar Linux distribution
- Node.js 18+
- 1GB RAM minimum

**Setup Steps:**

```bash
# 1. SSH into your server
ssh user@your-server-ip

# 2. Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Upload your project (or git clone)
scp farmers-friend.tar.gz user@your-server-ip:~/
tar -xzf farmers-friend.tar.gz
cd farmers-friend

# 4. Install dependencies and build
npm install
npm run build

# 5. Install PM2 for process management
sudo npm install -g pm2

# 6. Start the application
pm2 start npm --name "farmers-friend" -- start

# 7. Make PM2 persist on reboot
pm2 startup
pm2 save

# 8. Set up nginx reverse proxy (optional)
sudo apt-get install nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/farmers-friend
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/farmers-friend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**SSL Certificate (Free with Let's Encrypt):**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

### Option 2: Docker Deployment

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Create docker-compose.yml:**
```yaml
version: '3.8'
services:
  farmers-friend:
    build: .
    ports:
      - "3000:3000"
    restart: unless-stopped
    environment:
      - NODE_ENV=production
```

**Deploy with Docker:**
```bash
docker-compose up -d
```

---

## 🌍 Environment Variables

This application **requires NO environment variables** for basic operation. The Open-Meteo API is free and requires no API key.

**Optional Environment Variables:**
```bash
# Port (default: 3000)
PORT=3000

# Node environment
NODE_ENV=production
```

---

## 📊 Performance Optimization

### For Production Deployment:

1. **Enable Compression:**
   Next.js handles this automatically in production mode

2. **CDN Integration:**
   - Vercel includes free CDN
   - For self-hosting, use Cloudflare (free tier)

3. **Caching:**
   Static pages are cached by default
   API responses cache for reasonable duration

4. **Monitoring:**
   - Vercel Analytics (free)
   - Google Analytics integration
   - Custom monitoring with Sentry

---

## 🔒 Security Considerations

### Headers Configuration

Add to `next.config.js`:
```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

### Rate Limiting

For production, consider adding rate limiting to the API route:
```bash
npm install @upstash/ratelimit @upstash/redis
```

---

## 🧪 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test all pages load correctly
- [ ] Verify API endpoint responds properly
- [ ] Test form validation
- [ ] Check responsive design on mobile
- [ ] Verify weather API integration works
- [ ] Test error scenarios
- [ ] Check browser console for errors
- [ ] Validate SEO meta tags
- [ ] Test loading states and spinners

---

## 📈 Scaling Considerations

### Current Architecture:
- **Stateless**: No database, uses sessionStorage
- **Serverless-Ready**: API routes are serverless functions
- **Edge-Compatible**: Can deploy to edge networks

### If Traffic Increases:
1. **API Caching**: Cache weather responses (1-hour TTL)
2. **CDN**: Leverage CDN for static assets
3. **Load Balancing**: Multiple Next.js instances behind load balancer
4. **Database**: Add database for user accounts (future)

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Weather API Not Working
- Check internet connection
- Verify coordinates are valid (-90 to 90, -180 to 180)
- Open-Meteo API might be temporarily down (rare)
- Check browser console for CORS errors

---

## 📱 Mobile Deployment

### Progressive Web App (PWA)

Add to `public/manifest.json`:
```json
{
  "name": "Farmers Friend",
  "short_name": "Farmers Friend",
  "description": "Climate-Smart Crop Planner",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#10b981",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## 🌐 Domain Setup

### Custom Domain on Vercel:
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. SSL auto-configured

### Custom Domain on VPS:
1. Point A record to your server IP
2. Configure nginx as shown above
3. Get SSL with Let's Encrypt

---

## 📊 Analytics Integration

### Google Analytics

Add to `app/layout.tsx`:
```typescript
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

---

## 💰 Cost Estimation

### Vercel (Recommended)
- **Free Tier**: Unlimited for hobby/academic use
- **Pro**: $20/month (not needed for prototype)

### Self-Hosted VPS
- **DigitalOcean Droplet**: $4-6/month
- **AWS EC2 t2.micro**: Free tier (1 year), then ~$8/month
- **Domain**: ~$12/year

### Total Estimated Cost
- **Free Option**: $0/month (Vercel free tier)
- **Budget Self-Host**: ~$5-10/month
- **Custom Domain**: +$12/year (optional)

---

## ✅ Post-Deployment

After deploying:

1. **Test the Live Site:**
   - Submit a test farm assessment
   - Verify recommendations appear
   - Check mobile responsiveness

2. **Monitor Performance:**
   - Check loading times
   - Monitor API response times
   - Watch for errors in logs

3. **Share:**
   - Update project documentation with live URL
   - Create demo video/screenshots
   - Prepare presentation materials

---

## 🎓 Academic Presentation

### Demo Script:
1. **Introduce**: "Climate-Smart Crop Planner for farmers"
2. **Show Landing**: Clean, professional interface
3. **Fill Form**: Use Mumbai coordinates (19.07, 72.88)
4. **Explain API**: "Real weather data from Open-Meteo"
5. **Show Results**: Recommendations, risk level, weather
6. **Highlight**: Rules-based engine, sustainability focus

### Key Talking Points:
- Real-time weather integration
- Data-driven agricultural decisions
- Climate adaptation for farmers
- Scalable, modern architecture
- Sustainability impact

---

*Ready to deploy! Choose your platform and follow the guide above.*
