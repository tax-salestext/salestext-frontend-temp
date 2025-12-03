# ⚡ EC2 QUICK START - 45 Minutter til Live!

## 📥 Steg 1: Forberedelser (10 min)

### På din Mac:

```bash
# 1. Unpack
tar -xzf salestext-frontend-complete.tar.gz
cd salestext-tax-frontend

# 2. Install
npm install

# 3. Configure
cp .env.production.example .env.production.local

# 4. Generate secret
openssl rand -base64 32
# Kopier output

# 5. Edit .env.production.local
nano .env.production.local
# Lim inn secret ved NEXTAUTH_SECRET=
# Ctrl+O, Enter, Ctrl+X

# 6. Test build
npm run build
npm start
# Test på http://localhost:3000
# Stopp med Ctrl+C
```

---

## 🌐 Steg 2: DNS (5 min)

### I Domeneshop:
1. Logg inn på domeneshop.no
2. Velg `jarli.no`
3. DNS-innstillinger
4. Legg til A-record:
   - Type: **A**
   - Host: **tax**
   - Verdi: **13.51.206.34**
   - TTL: **3600**
5. Lagre
6. Vent 5-10 min

### Test DNS:
```bash
dig tax.jarli.no
# Skal vise: 13.51.206.34
```

---

## 🚀 Steg 3: Deploy (5 min)

```bash
# Make scripts executable
chmod +x deploy-to-ec2.sh

# Deploy!
./deploy-to-ec2.sh
```

**Output skal ende med:**
```
✅ Deployment complete!
✅ Application started
```

---

## 🔧 Steg 4: Konfigurer på EC2 (10 min)

### SSH til server:
```bash
ssh -i ~/.ssh/salestext-tax.pem ubuntu@ec2-13-51-206-34.eu-north-1.compute.amazonaws.com
```

### Konfigurer environment:
```bash
cd ~/salestext-tax-frontend

# Edit .env.production
nano .env.production
```

**Sett verdier:**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=paste-secret-from-step-1-here
```

Lagre: Ctrl+O, Enter, Ctrl+X

### Restart:
```bash
pm2 restart salestext-frontend
pm2 save
pm2 status
```

Skal vise:
```
┌─────┬────────────────────┬─────────┐
│ id  │ name               │ status  │
├─────┼────────────────────┼─────────┤
│ 0   │ salestext-backend  │ online  │
│ 1   │ salestext-frontend │ online  │
└─────┴────────────────────┴─────────┘
```

---

## 🔧 Steg 5: Setup Nginx (10 min)

```bash
cd ~/salestext-tax-frontend
chmod +x nginx-setup.sh
sudo ./nginx-setup.sh
```

Skal ende med:
```
✅ Nginx setup complete!
```

### Test:
```bash
curl http://localhost:3000
# Skal returnere HTML
```

---

## 🔐 Steg 6: Setup SSL (10 min)

### Edit email først:
```bash
nano ssl-setup.sh
```

Endre:
```bash
EMAIL="din-email@example.com"
```

Til:
```bash
EMAIL="din@faktiske-epost.no"
```

Lagre: Ctrl+O, Enter, Ctrl+X

### Kjør SSL setup:
```bash
chmod +x ssl-setup.sh
sudo ./ssl-setup.sh
```

Følg instruksjonene. Skal ende med:
```
✅ SSL setup complete!
🎉 Done! Your site is now secured with HTTPS!
```

---

## ✅ Steg 7: Test! (5 min)

### 1. Test HTTPS:
```bash
curl -I https://tax.jarli.no
```

Skal returnere:
```
HTTP/2 200
server: nginx
```

### 2. Test i browser:
- Åpne https://tax.jarli.no
- ✅ Skal vise landing page
- ✅ Grønn hengelås

### 3. Test signup:
- Klikk "Kom i gang"
- Fyll ut skjema
- ✅ Skal fungere når backend er klar

### 4. Test API routing:
```bash
curl https://tax.jarli.no/api/health
```
✅ Skal returnere backend health check

---

## 🎉 FERDIG!

**Frontend er live på:** https://tax.jarli.no 🚀

**Total tid:** 45 minutter  
**Kostnad:** 0 kr ekstra  

---

## 🔄 Senere Deployments (5 min)

```bash
cd salestext-tax-frontend
# Make changes...
./deploy-to-ec2.sh
```

Done! ✨

---

## 🐛 Hvis noe ikke fungerer:

### Frontend vises ikke:
```bash
ssh til EC2
pm2 logs salestext-frontend
pm2 restart salestext-frontend
```

### SSL fungerer ikke:
```bash
sudo certbot renew --nginx
sudo systemctl reload nginx
```

### 502 Bad Gateway:
```bash
pm2 status
pm2 restart salestext-frontend
sudo systemctl reload nginx
```

---

## 📚 Full dokumentasjon:

Se **EC2_DEPLOYMENT_GUIDE.md** for:
- Detaljert troubleshooting
- Nyttige kommandoer
- Arkitektur oversikt
- Full support

---

## 📞 Neste Steg:

1. ✅ Frontend deployed
2. ⬜ Implementer backend auth endpoints
3. ⬜ Test signup/login flow
4. ⬜ Bygg videre på cases management

**Backend må implementere:**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Se **BACKEND_API_SPEC.md**

---

**GRATULERER! 🎊**
