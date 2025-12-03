# 🚀 EC2 DEPLOYMENT GUIDE - Salestext Tax Frontend

## Oversikt

Deploy Next.js frontend direkte til din eksisterende EC2-server sammen med backend.

**Arkitektur:**
```
Internet → tax.jarli.no (DNS)
    ↓
EC2 (13.51.206.34)
    ↓
Nginx (Port 80/443)
    ├── / → Frontend (Port 3000) - Next.js
    └── /api → Backend (Port 3001) - Express
```

**Fordeler:**
- ✅ Alt på én server (enklere)
- ✅ Ingen ekstra kostnader
- ✅ Full kontroll
- ✅ Backend og frontend samme domain

**Ulemper:**
- ⚠️ Krever mer oppsett enn Vercel
- ⚠️ Du må administrere server selv

---

## ⏱️ Tidsestimat

- **Førstegangs setup:** 45-60 minutter
- **Senere deployments:** 5-10 minutter

---

## 📋 Forutsetninger

1. ✅ EC2-server kjører (du har dette)
2. ✅ Backend kjører på port 3001 (du har dette)
3. ⬜ SSH-tilgang til EC2
4. ⬜ Domeneshop DNS-tilgang
5. ⬜ Node.js installert på EC2

---

## 🚀 DEPLOYMENT (Første gang)

### Steg 1: Forberedelser på din Mac (10 min)

#### 1.1 Unpack frontend
```bash
tar -xzf salestext-frontend-complete.tar.gz
cd salestext-tax-frontend
```

#### 1.2 Installer dependencies
```bash
npm install
```

#### 1.3 Konfigurer environment variables
Opprett `.env.production.local`:
```bash
cat > .env.production.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=YOUR_SECRET_HERE
EOF
```

**Generer NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

Kopier resultatet og lim inn i `.env.production.local`

#### 1.4 Test bygget lokalt
```bash
npm run build
npm start
# Test på http://localhost:3000
```

Når det fungerer lokalt, stopp med Ctrl+C.

---

### Steg 2: DNS Konfigurasjon (5 min)

1. **Få EC2 IP-adresse:**
```bash
# Din EC2 IP (allerede kjent)
13.51.206.34
```

2. **Konfigurer Domeneshop:**
   - Logg inn på domeneshop.no
   - Velg domenet `jarli.no`
   - Gå til DNS-innstillinger
   - Legg til ny A-record:
     - **Type:** A
     - **Host:** tax
     - **Verdi:** 13.51.206.34
     - **TTL:** 3600
   - Lagre

3. **Vent 5-15 minutter** for DNS-propagering

4. **Test DNS:**
```bash
dig tax.jarli.no
# Skal vise 13.51.206.34
```

---

### Steg 3: Automatisk Deployment (5 min)

#### 3.1 Gjør deploy-script executable
```bash
chmod +x deploy-to-ec2.sh
```

#### 3.2 Kjør deployment
```bash
./deploy-to-ec2.sh
```

Dette scriptet vil:
1. ✅ Bygge applikasjonen
2. ✅ Pakke filene
3. ✅ Laste opp til EC2
4. ✅ Installere dependencies på EC2
5. ✅ Starte med PM2

**Output skal se slik ut:**
```
🚀 Deploying Salestext Tax Frontend to EC2
============================================
📦 Building application locally...
✅ Build complete
📦 Creating deployment package...
✅ Package created
📤 Uploading to EC2...
✅ Upload complete
🚀 Deploying on EC2...
✅ Application started
```

---

### Steg 4: SSH til EC2 og konfigurer (10 min)

#### 4.1 SSH inn på server
```bash
ssh -i ~/.ssh/salestext-tax.pem ubuntu@ec2-13-51-206-34.eu-north-1.compute.amazonaws.com
```

#### 4.2 Rediger environment variables
```bash
cd ~/salestext-tax-frontend
nano .env.production
```

Oppdater:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=paste-your-generated-secret-here
```

Lagre med: Ctrl+O, Enter, Ctrl+X

#### 4.3 Restart frontend
```bash
pm2 restart salestext-frontend
pm2 save
```

#### 4.4 Sjekk at det kjører
```bash
pm2 status
pm2 logs salestext-frontend --lines 20
```

Du skal se:
```
┌─────┬──────────────────────┬─────────┐
│ id  │ name                 │ status  │
├─────┼──────────────────────┼─────────┤
│ 0   │ salestext-backend    │ online  │
│ 1   │ salestext-frontend   │ online  │
└─────┴──────────────────────┴─────────┘
```

---

### Steg 5: Setup Nginx (10 min)

#### 5.1 Installer Nginx konfigurasjon
```bash
cd ~/salestext-tax-frontend
chmod +x nginx-setup.sh
sudo ./nginx-setup.sh
```

Dette vil:
- ✅ Installere Nginx
- ✅ Konfigurere routing
- ✅ Sette opp proxy til frontend (port 3000)
- ✅ Sette opp proxy til backend API (port 3001)

#### 5.2 Test Nginx
```bash
sudo nginx -t
sudo systemctl status nginx
```

#### 5.3 Test uten SSL først
```bash
curl -I http://tax.jarli.no
# Skal returnere 200 OK eller 301 redirect
```

---

### Steg 6: Setup SSL med Let's Encrypt (10 min)

#### 6.1 Rediger email i ssl-setup.sh
```bash
nano ssl-setup.sh
```

Endre linjen:
```bash
EMAIL="din-email@example.com"  # CHANGE THIS!
```

Til:
```bash
EMAIL="din@epost.no"  # Din faktiske epost
```

Lagre: Ctrl+O, Enter, Ctrl+X

#### 6.2 Kjør SSL setup
```bash
chmod +x ssl-setup.sh
sudo ./ssl-setup.sh
```

Dette vil:
- ✅ Installere Certbot
- ✅ Få SSL-sertifikat fra Let's Encrypt
- ✅ Konfigurere Nginx for HTTPS
- ✅ Sette opp auto-renewal

**Følg instruksjonene på skjermen.**

#### 6.3 Test HTTPS
```bash
curl -I https://tax.jarli.no
```

Skal returnere:
```
HTTP/2 200
server: nginx
...
```

---

### Steg 7: Test at alt fungerer! (5 min)

1. **Åpne browser**
   - Gå til https://tax.jarli.no
   - ✅ Skal vise landing page

2. **Test signup**
   - Klikk "Kom i gang"
   - Fyll ut skjema
   - ✅ Skal opprette bruker (når backend er klar)

3. **Test login**
   - Gå til /login
   - Logg inn
   - ✅ Skal redirecte til dashboard

4. **Test API routing**
   ```bash
   curl https://tax.jarli.no/api/health
   ```
   ✅ Skal returnere backend health check

---

## 🔄 SENERE DEPLOYMENTS (Kun 5 min!)

Når du har gjort endringer i koden:

```bash
cd salestext-tax-frontend

# Make your changes...

# Deploy
./deploy-to-ec2.sh
```

Det er alt! ✨

---

## 📊 Arkitektur Oversikt

```
┌─────────────────────────────────────────┐
│         Internet / Browser              │
└────────────────┬────────────────────────┘
                 │ HTTPS (443)
                 ▼
┌─────────────────────────────────────────┐
│      Nginx Reverse Proxy (EC2)          │
│                                          │
│  tax.jarli.no/       → localhost:3000   │
│  tax.jarli.no/api/*  → localhost:3001   │
└────────┬───────────────────┬────────────┘
         │                   │
         ▼                   ▼
┌────────────────┐  ┌────────────────────┐
│   Next.js      │  │   Express API      │
│   Frontend     │  │   Backend          │
│   Port 3000    │  │   Port 3001        │
│   (PM2)        │  │   (PM2)            │
└────────────────┘  └────────────────────┘
```

---

## 🛠️ Nyttige Kommandoer

### PM2 Management
```bash
# Status
pm2 status

# Logs
pm2 logs salestext-frontend
pm2 logs salestext-frontend --lines 50

# Restart
pm2 restart salestext-frontend

# Stop
pm2 stop salestext-frontend

# Start
pm2 start salestext-frontend

# Monitor
pm2 monit
```

### Nginx Management
```bash
# Test config
sudo nginx -t

# Reload
sudo systemctl reload nginx

# Restart
sudo systemctl restart nginx

# Status
sudo systemctl status nginx

# Logs
sudo tail -f /var/log/nginx/salestext-frontend-access.log
sudo tail -f /var/log/nginx/salestext-frontend-error.log
```

### SSL Management
```bash
# Check certificates
sudo certbot certificates

# Renew (manual)
sudo certbot renew

# Test renewal
sudo certbot renew --dry-run
```

---

## 🐛 Troubleshooting

### Frontend vises ikke

**Problem:** Browser viser feil når du går til https://tax.jarli.no

**Debug:**
```bash
# 1. Sjekk at frontend kjører
pm2 status salestext-frontend

# 2. Sjekk frontend logs
pm2 logs salestext-frontend --lines 50

# 3. Test lokalt på serveren
curl http://localhost:3000

# 4. Restart frontend
pm2 restart salestext-frontend
```

---

### DNS fungerer ikke

**Problem:** tax.jarli.no gir ikke svar

**Debug:**
```bash
# Test DNS
dig tax.jarli.no

# Skal vise:
# tax.jarli.no.  3600  IN  A  13.51.206.34

# Hvis ikke, vent eller sjekk Domeneshop konfig
```

---

### SSL-sertifikat feiler

**Problem:** HTTPS fungerer ikke, "Not Secure" i browser

**Debug:**
```bash
# 1. Sjekk Nginx config
sudo nginx -t

# 2. Sjekk sertifikat
sudo certbot certificates

# 3. Prøv å fornye
sudo certbot renew --nginx

# 4. Sjekk Nginx error logs
sudo tail -f /var/log/nginx/error.log
```

---

### "502 Bad Gateway"

**Problem:** Nginx viser 502 error

**Debug:**
```bash
# Frontend kjører ikke
pm2 status salestext-frontend

# Start hvis stopped
pm2 start salestext-frontend

# Sjekk at den lytter på port 3000
netstat -tlnp | grep 3000
```

---

### Backend API fungerer ikke

**Problem:** Frontend laster, men API calls feiler

**Debug:**
```bash
# 1. Test backend direkte
curl http://localhost:3001/health

# 2. Sjekk backend logs
pm2 logs salestext-backend --lines 50

# 3. Test via Nginx
curl https://tax.jarli.no/api/health

# 4. Sjekk Nginx routing
sudo nginx -t
sudo systemctl reload nginx
```

---

## ✅ Success Criteria

Frontend er deployed og fungerer når:

- ✅ https://tax.jarli.no viser landing page
- ✅ Grønn hengelås (SSL) i browser
- ✅ /signup fungerer
- ✅ /login fungerer
- ✅ /dashboard krever innlogging
- ✅ API calls går til backend
- ✅ `pm2 status` viser begge apps online
- ✅ Logs ser bra ut

---

## 📈 Neste Steg

Etter deployment:

1. **Backend Auth**
   - Implementer `/api/auth/register`
   - Implementer `/api/auth/login`
   - Implementer `/api/auth/me`
   - Se BACKEND_API_SPEC.md

2. **Test Full Flow**
   - Signup ny bruker
   - Login
   - Se dashboard
   - Logout

3. **Bygg Videre**
   - Cases management
   - Document upload
   - Altinn consent

---

## 💰 Kostnader

**EC2:** Allerede dekket (eksisterende instans)  
**SSL:** Gratis (Let's Encrypt)  
**Domene:** Allerede dekket (jarli.no)

**Total ekstrakostnad:** 0 kr 🎉

---

## 🎉 Gratulerer!

Du har nå:
- ✅ Frontend deployed på EC2
- ✅ Nginx reverse proxy
- ✅ SSL/HTTPS aktivert
- ✅ Auto-deployment script
- ✅ PM2 process management
- ✅ Professional production setup

**Frontend er live på:** https://tax.jarli.no 🚀

---

## 📞 Support

**Ved problemer:**
1. Sjekk troubleshooting-seksjonen
2. Se PM2 logs: `pm2 logs salestext-frontend`
3. Se Nginx logs: `sudo tail -f /var/log/nginx/error.log`
4. Test komponenter individuelt
5. Kontakt for hjelp

**Dokumentasjon:**
- README.md - Full docs
- BACKEND_API_SPEC.md - Backend requirements
- nginx-config - Nginx konfigurasjon
- ecosystem.config.js - PM2 konfigurasjon
