# 🚀 DEPLOYMENT GUIDE FOR JARL-GUNNAR

## Quick Start (5 minutter)

### Steg 1: Last ned koden
```bash
cd /home/claude
tar -czf salestext-frontend.tar.gz salestext-tax-frontend/
```

Last ned `salestext-frontend.tar.gz` til din Mac.

### Steg 2: Deploy til Vercel (Anbefalt)

1. **Opprett GitHub repo**
```bash
cd salestext-tax-frontend
git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/tax-salestext/salestext-tax-frontend
git push -u origin main
```

2. **Deploy til Vercel**
   - Gå til [vercel.com](https://vercel.com)
   - Klikk "Import Project"
   - Velg GitHub repository
   - Vercel detekterer automatisk Next.js

3. **Sett environment variables i Vercel:**
   - `NEXT_PUBLIC_API_URL` = `http://ec2-13-51-206-34.eu-north-1.compute.amazonaws.com:3001`
   - `NEXTAUTH_URL` = `https://tax.jarli.no` (eller Vercel URL først)
   - `NEXTAUTH_SECRET` = (generer med: `openssl rand -base64 32`)

4. **Deploy!**
   - Klikk "Deploy"
   - Venter 2-3 minutter
   - Frontend er live! 🎉

### Steg 3: Konfigurer domene

1. **I Vercel:**
   - Gå til Settings → Domains
   - Legg til `tax.jarli.no`

2. **I Domeneshop:**
   - Logg inn på domeneshop.no
   - Velg jarli.no
   - Legg til DNS-record:
     - Type: `CNAME`
     - Host: `tax`
     - Verdi: `cname.vercel-dns.com`
     - TTL: 3600

3. **Oppdater NEXTAUTH_URL i Vercel:**
   - Gå til Settings → Environment Variables
   - Endre `NEXTAUTH_URL` til `https://tax.jarli.no`
   - Redeploy

## 🔐 Google OAuth Setup (Valgfritt)

Hvis du vil ha "Logg inn med Google":

1. **Google Cloud Console**
   - Gå til [console.cloud.google.com](https://console.cloud.google.com)
   - Opprett nytt prosjekt "Salestext Tax"
   - Aktiver Google+ API

2. **Opprett OAuth credentials**
   - APIs & Services → Credentials
   - Create Credentials → OAuth 2.0 Client ID
   - Application type: Web application
   - Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google` (for testing)
     - `https://tax.jarli.no/api/auth/callback/google` (for produksjon)

3. **Legg til i Vercel**
   - Settings → Environment Variables
   - `GOOGLE_CLIENT_ID` = din client ID
   - `GOOGLE_CLIENT_SECRET` = din client secret

## 🧪 Test før deployment

1. **Lokalt**
```bash
cd salestext-tax-frontend
npm install
cp .env.example .env.local
# Rediger .env.local med dine verdier
npm run dev
```

2. **Test at det fungerer:**
   - Gå til http://localhost:3000
   - Klikk "Kom i gang"
   - Opprett bruker med epost
   - Logg inn
   - Se dashboard

## 📋 Backend Endringer Nødvendig

Frontend forventer disse endepunktene i backend:

### 1. Register endpoint
```typescript
POST /api/auth/register
Body: {
  email: string,
  password: string,
  name: string,
  phone?: string
}
Response: {
  message: "User created successfully",
  user: { id, email, name, role }
}
```

### 2. Login endpoint  
```typescript
POST /api/auth/login
Body: {
  email: string,
  password: string
}
Response: {
  token: string,
  user: { id, email, name, role }
}
```

### 3. Google OAuth endpoint (valgfritt)
```typescript
POST /api/auth/google
Body: {
  idToken: string,
  email: string,
  name: string
}
Response: {
  token: string,
  user: { id, email, name, role }
}
```

### 4. Get current user
```typescript
GET /api/auth/me
Headers: { Authorization: "Bearer <token>" }
Response: {
  id: string,
  email: string,
  name: string,
  role: "user" | "admin"
}
```

## 🔧 Backend CORS Konfigurasjon

Legg til i backend (Express):

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://tax.jarli.no',
    'https://salestext-tax-frontend.vercel.app'
  ],
  credentials: true
}));
```

## 🎯 Deployment Sjekkliste

### Før deployment:
- [ ] GitHub repo opprettet
- [ ] `.env.local` konfigurert lokalt
- [ ] Testet at signup fungerer
- [ ] Testet at login fungerer
- [ ] Testet at dashboard vises

### Vercel deployment:
- [ ] Repo importert til Vercel
- [ ] Environment variables satt
- [ ] NEXTAUTH_SECRET generert
- [ ] First deployment completed

### Domain setup:
- [ ] DNS CNAME record lagt til
- [ ] Domain verifisert i Vercel
- [ ] NEXTAUTH_URL oppdatert
- [ ] HTTPS fungerer

### Backend integration:
- [ ] Backend endpoints implementert
- [ ] CORS konfigurert
- [ ] JWT authentication fungerer
- [ ] Test signup/login mot backend

### Google OAuth (valgfritt):
- [ ] Google Cloud project opprettet
- [ ] OAuth credentials opprettet
- [ ] Redirect URIs konfigurert
- [ ] Credentials lagt til i Vercel
- [ ] Backend `/api/auth/google` endpoint

## 🆘 Troubleshooting

### "Cannot reach backend"
- Sjekk at `NEXT_PUBLIC_API_URL` er riktig i Vercel
- Test backend direkte: `curl http://ec2-13-51-206-34.eu-north-1.compute.amazonaws.com:3001/health`
- Sjekk CORS i backend logs

### "NextAuth error"
- Verify `NEXTAUTH_URL` matches actual domain
- Check `NEXTAUTH_SECRET` is set and min 32 chars
- Clear browser cookies and try again

### "Google login fails"
- Check redirect URI is exactly right (med/uten trailing slash)
- Verify Google+ API is enabled
- Check credentials are in Vercel environment variables

## 📞 Hjelp

Hvis du står fast:
1. Sjekk README.md i prosjektet
2. Se Vercel deployment logs
3. Sjekk browser console for errors
4. Kontakt Claude for videre hjelp

## 🎉 Når det fungerer

Du skal kunne:
1. Gå til https://tax.jarli.no
2. Klikke "Kom i gang"
3. Registrere ny bruker med epost
4. Logge inn
5. Se dashboard med ditt navn

---

**Neste steg etter deployment:**
- Implementer backend auth endpoints
- Bygg ut cases management UI
- Legg til document upload
- Integrer Altinn consent flow
