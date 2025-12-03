# Salestext Tax - Frontend

Modern Next.js 14 frontend for Salestext Tax - digital løsning for skattemessig behandling av tap.

## 🚀 Features

- ✅ **Email/Password Authentication** - Standard login/signup
- ✅ **Google OAuth** - One-click login with Google
- ✅ **NextAuth.js** - Secure session management
- ✅ **TypeScript** - Type-safe codebase
- ✅ **Tailwind CSS** - Government Blue design system
- ✅ **Next.js 14 App Router** - Modern React patterns
- ✅ **Protected Routes** - Automatic auth checks
- ✅ **API Integration** - Ready for backend connection

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running (default: http://ec2-13-51-206-34.eu-north-1.compute.amazonaws.com:3001)

## 🛠️ Installation

1. **Clone repository**
```bash
git clone https://github.com/tax-salestext/salestext-tax-frontend
cd salestext-tax-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
# Required
NEXT_PUBLIC_API_URL=http://ec2-13-51-206-34.eu-north-1.compute.amazonaws.com:3001
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-random-secret-min-32-chars

# Optional - for Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

4. **Run development server**
```bash
npm run dev
```

Visit http://localhost:3000

## 🔐 Authentication Setup

### Email/Password Login

Works out of the box. Backend API needs these endpoints:

- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/me` - Get current user

### Google OAuth Setup

1. **Create Google OAuth credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
   - Add production URI: `https://tax.jarli.no/api/auth/callback/google`

2. **Add credentials to `.env.local`**
```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

3. **Backend integration**

Your backend needs a `POST /api/auth/google` endpoint:
```typescript
// Request body
{
  idToken: string,
  email: string,
  name: string
}

// Response
{
  token: string,
  user: {
    id: string,
    email: string,
    name: string,
    role: string
  }
}
```

## 📁 Project Structure

```
salestext-tax-frontend/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── api/               # API routes
│   │   │   └── auth/          # Auth endpoints
│   │   ├── dashboard/         # Protected dashboard
│   │   ├── login/             # Login page
│   │   ├── signup/            # Signup page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── layout/            # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   └── AppLayout.tsx
│   │   └── ui/                # UI components
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Badge.tsx
│   ├── lib/
│   │   ├── api/               # API client
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── cases.ts
│   │   │   └── documents.ts
│   │   ├── types/             # TypeScript types
│   │   │   ├── user.ts
│   │   │   └── case.ts
│   │   ├── utils/             # Utilities
│   │   │   └── formatters.ts
│   │   └── hooks/             # Custom hooks
│   │       └── useAuth.ts
│   └── styles/
│       └── globals.css        # Global styles
├── public/                    # Static files
├── .env.example              # Environment template
├── next.config.js            # Next.js config
├── tailwind.config.ts        # Tailwind config
├── tsconfig.json             # TypeScript config
└── package.json              # Dependencies
```

## 🎨 Design System

### Colors (Government Blue)
```css
--primary: #0066CC
--primary-dark: #003D7A
--primary-light: #E6F2FF
--success: #00A86B
--warning: #FFA500
--error: #D32F2F
```

### Tailwind Classes
```tsx
bg-primary         // Primary blue
bg-primary-dark    // Dark blue
bg-primary-light   // Light blue
text-primary       // Primary text
hover:bg-primary-dark
```

## 🚀 Deployment

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import GitHub repository
   - Configure environment variables:
     - `NEXT_PUBLIC_API_URL`
     - `NEXTAUTH_URL`
     - `NEXTAUTH_SECRET`
     - `GOOGLE_CLIENT_ID` (optional)
     - `GOOGLE_CLIENT_SECRET` (optional)
   - Deploy!

3. **Configure domain**
   - In Vercel dashboard: Settings → Domains
   - Add `tax.jarli.no`
   - Update DNS at Domeneshop:
     - Type: `CNAME`
     - Name: `tax` (or `@` for root)
     - Value: `cname.vercel-dns.com`

### Option 2: Manual Deployment

1. **Build production**
```bash
npm run build
```

2. **Start production server**
```bash
npm start
```

3. **PM2 (for persistent running)**
```bash
npm install -g pm2
pm2 start npm --name "salestext-frontend" -- start
pm2 save
pm2 startup
```

### Environment Variables (Production)

```env
NEXT_PUBLIC_API_URL=https://api.tax.jarli.no
NEXTAUTH_URL=https://tax.jarli.no
NEXTAUTH_SECRET=your-secure-production-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

## 📝 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript checks
```

## 🔌 API Integration

The frontend expects these backend endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/google` - Login with Google OAuth
- `GET /api/auth/me` - Get current user

### Cases
- `GET /api/cases` - List all cases
- `POST /api/cases` - Create new case
- `GET /api/cases/:id` - Get single case
- `PATCH /api/cases/:id` - Update case
- `DELETE /api/cases/:id` - Delete case

### Documents
- `POST /api/cases/:id/documents` - Upload document
- `GET /api/cases/:id/documents` - List documents
- `DELETE /api/cases/:caseId/documents/:docId` - Delete document

## 🔒 Security

- ✅ HTTPS only in production
- ✅ Secure JWT tokens
- ✅ HTTP-only cookies
- ✅ CSRF protection
- ✅ Environment variables for secrets
- ✅ Input validation
- ✅ XSS protection

## 🐛 Troubleshooting

### "Cannot connect to backend"
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify backend is running
- Check CORS configuration on backend

### "NextAuth callback error"
- Verify `NEXTAUTH_URL` matches your domain
- Check `NEXTAUTH_SECRET` is set
- For Google: verify redirect URI in Google Console

### "Google login not working"
- Check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- Verify redirect URI: `{NEXTAUTH_URL}/api/auth/callback/google`
- Make sure Google+ API is enabled

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Auth**: NextAuth.js
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **HTTP Client**: Axios
- **Date Handling**: date-fns

## 🎯 Next Steps

1. ✅ Login/Signup pages - DONE
2. ⬜ Cases management pages
3. ⬜ Document upload UI
4. ⬜ Altinn consent flow
5. ⬜ Tax data visualization
6. ⬜ Admin dashboard
7. ⬜ Email notifications
8. ⬜ BankID integration (for signatures)

## 📞 Support

For issues or questions:
- GitHub Issues: [tax-salestext/salestext-tax-frontend/issues](https://github.com/tax-salestext/salestext-tax-frontend/issues)
- Email: support@salestext.no

## 📄 License

Private - All rights reserved to Salestext AS

---

**Built with ❤️ for Norwegian tax compliance**
