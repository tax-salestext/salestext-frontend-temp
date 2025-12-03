# Backend API Spesifikasjon for Auth

## 🎯 Påkrevde endepunkter for frontend

### 1. POST /api/auth/register

Registrer ny bruker med epost og passord.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "name": "Ola Nordmann",
  "phone": "+47 123 45 678"  // Valgfritt
}
```

**Response (201 Created):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "Ola Nordmann",
    "phone": "+47 123 45 678",
    "role": "user",
    "createdAt": "2024-12-03T10:00:00Z"
  }
}
```

**Error Response (400/409):**
```json
{
  "error": "Email already exists",
  "message": "A user with this email already exists"
}
```

**Implementasjon:**
```typescript
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

router.post('/auth/register', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(409).json({ 
        error: 'Email already exists' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        phone,
        role: 'user',
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        createdAt: true,
      }
    });

    res.status(201).json({
      message: 'User created successfully',
      user
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

---

### 2. POST /api/auth/login

Logg inn med epost og passord, returner JWT token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "Ola Nordmann",
    "role": "user"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Invalid credentials",
  "message": "Email or password is incorrect"
}
```

**Implementasjon:**
```typescript
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email and password are required' 
      });
    }

    // Find user (include password for verification)
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user || !user.password) {
      return res.status(401).json({ 
        error: 'Invalid credentials' 
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ 
        error: 'Invalid credentials' 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        role: user.role 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    // Return token and user (without password)
    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

---

### 3. GET /api/auth/me

Hent innlogget bruker basert på JWT token.

**Request Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "Ola Nordmann",
  "phone": "+47 123 45 678",
  "role": "user",
  "createdAt": "2024-12-03T10:00:00Z",
  "updatedAt": "2024-12-03T10:00:00Z"
}
```

**Error Response (401):**
```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**Implementasjon:**
```typescript
// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
    req.userId = decoded.userId;
    next();
  });
};

// Protected route
router.get('/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

---

### 4. POST /api/auth/google (Valgfritt)

Autentiser bruker via Google OAuth.

**Request:**
```json
{
  "idToken": "google-id-token-from-oauth",
  "email": "user@example.com",
  "name": "Ola Nordmann"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "Ola Nordmann",
    "role": "user"
  }
}
```

**Implementasjon:**
```typescript
import { OAuth2Client } from 'google-auth-library';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post('/auth/google', async (req, res) => {
  try {
    const { idToken, email, name } = req.body;

    // Verify Google token (optional but recommended)
    // const ticket = await googleClient.verifyIdToken({
    //   idToken,
    //   audience: process.env.GOOGLE_CLIENT_ID,
    // });
    // const payload = ticket.getPayload();

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name,
          role: 'user',
          // No password for OAuth users
        }
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        role: user.role 
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      }
    });
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

---

## 🗄️ Database Schema Updates

Hvis du bruker Prisma, oppdater `schema.prisma`:

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String?  // Nullable for OAuth users
  name      String
  phone     String?
  role      String   @default("user")  // "user" or "admin"
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  cases     Case[]
  
  @@map("users")
}
```

Kjør migration:
```bash
npx prisma migrate dev --name add-auth-fields
```

---

## 🔐 Environment Variables

Legg til i backend `.env`:

```env
JWT_SECRET=your-secure-jwt-secret-min-32-chars
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

Generer JWT_SECRET:
```bash
openssl rand -base64 32
```

---

## ✅ Testing

Test endpoints med curl:

**Register:**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "securepass123",
    "name": "Test User"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "securepass123"
  }'
```

**Get current user:**
```bash
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📋 Checklist

- [ ] POST /api/auth/register implementert
- [ ] POST /api/auth/login implementert
- [ ] GET /api/auth/me implementert
- [ ] JWT authentication middleware
- [ ] Password hashing med bcrypt
- [ ] Database schema oppdatert
- [ ] CORS konfigurert for frontend
- [ ] Environment variables satt
- [ ] Endpoints testet med curl
- [ ] POST /api/auth/google (valgfritt)

---

**Når disse endepunktene er implementert kan frontend koble seg til og alt skal fungere!** 🎉
