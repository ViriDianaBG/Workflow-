# 🚀 Deployment Anleitung

Dieses Dokument beschreibt verschiedene Deployment-Optionen für das Design Monitoring System Frontend.

## 📋 Inhaltsverzeichnis

1. [Vercel Deployment](#vercel-deployment) ⚡ Schnellste Option
2. [Netlify Deployment](#netlify-deployment)
3. [Docker Deployment](#docker-deployment)
4. [Selbst-Hosting (VPS)](#selbst-hosting-vps)
5. [Environment Variables](#environment-variables)

---

## ⚡ Vercel Deployment (Empfohlen)

**Vorteile:** Automatisches Deployment, CDN, kostenlos für kleine Projekte

### Schritt 1: Vercel Account erstellen

1. Gehe zu [vercel.com](https://vercel.com)
2. Sign up mit GitHub-Account

### Schritt 2: Projekt importieren

1. Dashboard → **"Add New..."** → **"Project"**
2. **Import Git Repository** → Wähle dein GitHub-Repo
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`

### Schritt 3: Environment Variables setzen

In Vercel Dashboard → Settings → Environment Variables:

```
VITE_API_URL=https://your-backend.com/api
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-key
```

### Schritt 4: Deploy

1. Klicke **"Deploy"**
2. Nach ~2 Minuten ist deine App live!
3. URL: `https://design-monitoring-frontend.vercel.app`

### Automatische Deployments

- Jeder Push auf `main` → automatisches Production Deployment
- Jeder PR → Preview Deployment mit eigener URL
- Branches → automatische Preview-URLs

### Custom Domain

Settings → Domains → Add Domain:
```
your-company.com
monitoring.your-company.com
```

---

## 🎯 Netlify Deployment

**Vorteile:** Einfaches Setup, gute Free-Tier, Form-Handling

### Schritt 1: Netlify Account erstellen

1. Gehe zu [netlify.com](https://netlify.com)
2. Sign up mit GitHub

### Schritt 2: Site erstellen

1. **"Add new site"** → **"Import an existing project"**
2. Wähle GitHub → Autorisiere → Wähle Repository
3. Build Settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Schritt 3: Environment Variables

Site settings → Build & deploy → Environment:

```
VITE_API_URL=https://your-backend.com/api
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-key
```

### Schritt 4: Deploy

1. **"Deploy site"**
2. URL: `https://random-name.netlify.app`

### Custom Domain

Domain settings → Add custom domain

### Redirects für React Router

Erstelle `public/_redirects`:
```
/*    /index.html   200
```

---

## 🐳 Docker Deployment

**Vorteile:** Konsistente Umgebung, läuft überall

### Dockerfile erstellen

Erstelle `/Dockerfile`:

```dockerfile
# Build Stage
FROM node:18-alpine AS builder

WORKDIR /app

# Dependencies installieren
COPY package*.json ./
RUN npm ci

# Source Code kopieren und bauen
COPY . .
RUN npm run build

# Production Stage
FROM nginx:alpine

# Gebaute App kopieren
COPY --from=builder /app/dist /usr/share/nginx/html

# Nginx-Konfiguration für React Router
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### .dockerignore erstellen

Erstelle `/.dockerignore`:

```
node_modules
dist
.git
.env
*.md
.vscode
.idea
```

### Build & Run

```bash
# Image bauen
docker build -t design-monitoring-frontend .

# Container starten
docker run -p 8080:80 design-monitoring-frontend

# Mit Environment Variables
docker run -p 8080:80 \
  -e VITE_API_URL=https://api.company.com \
  design-monitoring-frontend
```

### Docker Compose

Erstelle `/docker-compose.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "8080:80"
    environment:
      - VITE_API_URL=https://api.company.com
      - VITE_SUPABASE_URL=https://project.supabase.co
      - VITE_SUPABASE_ANON_KEY=your-key
    restart: unless-stopped
```

Start mit:
```bash
docker-compose up -d
```

---

## 🖥️ Selbst-Hosting (VPS)

**Für:** Vollständige Kontrolle, eigene Server

### Voraussetzungen

- Ubuntu/Debian Server
- Root/Sudo-Zugriff
- Domain (optional)

### Schritt 1: Server vorbereiten

```bash
# SSH in Server
ssh user@your-server.com

# System updaten
sudo apt update && sudo apt upgrade -y

# Node.js installieren
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Nginx installieren
sudo apt install -y nginx

# Certbot für SSL (optional)
sudo apt install -y certbot python3-certbot-nginx
```

### Schritt 2: Projekt deployen

```bash
# Git Repository klonen
cd /var/www
sudo git clone https://github.com/USERNAME/design-monitoring-frontend.git
cd design-monitoring-frontend

# Dependencies installieren
sudo npm install

# Environment Variables setzen
sudo nano .env
# VITE_API_URL=https://api.your-company.com
# ...

# Build erstellen
sudo npm run build
```

### Schritt 3: Nginx konfigurieren

```bash
sudo nano /etc/nginx/sites-available/design-monitoring
```

Inhalt:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/design-monitoring-frontend/dist;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Aktivieren:

```bash
sudo ln -s /etc/nginx/sites-available/design-monitoring /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Schritt 4: SSL mit Let's Encrypt

```bash
sudo certbot --nginx -d your-domain.com
```

### Schritt 5: Auto-Updates mit Git Hooks (optional)

```bash
# Deploy-Script erstellen
sudo nano /var/www/design-monitoring-frontend/deploy.sh
```

Inhalt:

```bash
#!/bin/bash
cd /var/www/design-monitoring-frontend
git pull origin main
npm install
npm run build
sudo systemctl reload nginx
```

Executable machen:

```bash
sudo chmod +x deploy.sh
```

Updates durchführen:

```bash
./deploy.sh
```

---

## 🔧 Environment Variables

### Production Variables

Erstelle `.env.production`:

```env
# Production API
VITE_API_URL=https://api.your-company.com/api
VITE_API_TIMEOUT=30000

# Supabase (falls verwendet)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-production-key

# Feature Flags
VITE_FEATURE_AI_VALIDATION=true
VITE_FEATURE_REALTIME_UPDATES=true

# Analytics (optional)
VITE_ANALYTICS_ID=G-XXXXXXXXXX

# Environment
VITE_ENV=production
```

### Staging Variables

Erstelle `.env.staging`:

```env
VITE_API_URL=https://staging-api.your-company.com/api
VITE_SUPABASE_URL=https://staging-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-staging-key
VITE_ENV=staging
```

### Build mit spezifischer Env-Datei

```bash
# Production
npm run build -- --mode production

# Staging
npm run build -- --mode staging
```

---

## 📊 Performance Optimierung

### Build Optimierung

```bash
# Installiere vite-plugin-compression
npm install -D vite-plugin-compression
```

In `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    compression({
      algorithm: 'gzip',
      ext: '.gz',
    })
  ],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Console.logs entfernen
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['lucide-react', 'recharts'],
        },
      },
    },
  },
})
```

### CDN für Assets

```javascript
// vite.config.js
export default defineConfig({
  build: {
    assetsDir: 'assets',
    assetsInlineLimit: 4096, // Assets < 4KB werden inline
  },
})
```

---

## 🔐 Sicherheit

### Security Headers (Nginx)

```nginx
# In /etc/nginx/sites-available/design-monitoring

add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';" always;
```

### HTTPS Erzwingen

```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## 📈 Monitoring & Logging

### Vercel/Netlify

- Integrierte Analytics im Dashboard
- Error Tracking automatisch

### Self-Hosted

```bash
# Nginx Access Logs
sudo tail -f /var/log/nginx/access.log

# Nginx Error Logs
sudo tail -f /var/log/nginx/error.log
```

### Error Tracking (Optional)

Installiere [Sentry](https://sentry.io):

```bash
npm install @sentry/react
```

```typescript
// main.tsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.VITE_ENV,
});
```

---

## ✅ Deployment Checkliste

### Vor dem Deployment

- [ ] `.env` Datei ist NICHT im Git
- [ ] `.env.example` ist dokumentiert
- [ ] Build läuft ohne Errors (`npm run build`)
- [ ] Alle API-Endpoints sind korrekt konfiguriert
- [ ] Backend ist erreichbar
- [ ] CORS ist korrekt konfiguriert

### Nach dem Deployment

- [ ] App ist unter URL erreichbar
- [ ] Login funktioniert
- [ ] API-Calls funktionieren
- [ ] File-Uploads funktionieren (falls implementiert)
- [ ] Responsiveness auf Mobile testen
- [ ] SSL-Zertifikat ist gültig (HTTPS)
- [ ] Console enthält keine Errors

### Continuous Monitoring

- [ ] Uptime Monitoring (z.B. UptimeRobot)
- [ ] Error Tracking (z.B. Sentry)
- [ ] Performance Monitoring
- [ ] Log-Rotation konfiguriert

---

## 🆘 Troubleshooting

### Problem: "API calls failing"

**Lösung:**
1. Prüfe `VITE_API_URL` in Environment Variables
2. Prüfe CORS-Einstellungen im Backend
3. Console → Network Tab → Prüfe Requests

### Problem: "White page after deployment"

**Lösung:**
1. Prüfe Browser Console auf Errors
2. Nginx: Prüfe `try_files` Konfiguration
3. Vercel/Netlify: Prüfe Build Logs

### Problem: "Environment Variables not working"

**Lösung:**
1. Stelle sicher, dass sie mit `VITE_` beginnen
2. Nach Änderung neu bauen: `npm run build`
3. In Vercel/Netlify: Deploy nach Env-Änderung neu triggern

---

## 📞 Support

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Netlify Docs: [docs.netlify.com](https://docs.netlify.com)
- Docker Docs: [docs.docker.com](https://docs.docker.com)
- Nginx Docs: [nginx.org/en/docs](https://nginx.org/en/docs)

---

**Viel Erfolg beim Deployment! 🚀**
