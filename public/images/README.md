# Salestext Tax Logoer

## Plassering
Logoene ligger i `/public/images/`

## Varianter

### Light (for lys bakgrunn)
**Fil:** `salestext-tax-logo-light.svg`  
**Bruk på:** Hvit/lys bakgrunn  
**Farger:** Blå tekst (#003D7A), oransje § (#E86C3A)

### Dark (for mørk bakgrunn)
**Fil:** `salestext-tax-logo-dark.svg`  
**Bruk på:** Mørk bakgrunn  
**Farger:** Hvit/lys tekst

## Implementering i Next.js

```tsx
import Image from 'next/image';

// Light version
<Image 
  src="/images/salestext-tax-logo-light.svg" 
  alt="Salestext Tax"
  width={240}
  height={80}
  priority
/>

// Dark version (for mørk modus)
<Image 
  src="/images/salestext-tax-logo-dark.svg" 
  alt="Salestext Tax"
  width={240}
  height={80}
  priority
/>
```

## Hvor logoene brukes

- ✅ Landing page (`src/app/page.tsx`)
- ✅ Login page (`src/app/login/page.tsx`)
- ✅ Signup page (`src/app/signup/page.tsx`)
- ✅ Sidebar (`src/components/layout/Sidebar.tsx`)

## Størrelser

**Standard størrelse:** 240x80px  
**Login/Signup:** 280x93px (litt større)  
**Sidebar:** 200x67px (kompakt)

Størrelsene er proporsjonsriktige til original SVG (420x140).
