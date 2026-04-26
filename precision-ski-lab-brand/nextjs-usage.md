# Next.js usage

Copy the whole `brand` folder into:

```txt
/public/brand
```

Use navbar logo:

```tsx
<img src="/brand/logo-navbar.svg" alt="Precision Ski Lab Sibiu" className="h-12 w-auto" />
```

Use favicon in `src/app/layout.tsx` metadata:

```tsx
export const metadata = {
  title: "Precision Ski Lab Sibiu",
  description: "Service ski premium în Sibiu. Diagnostic tehnic și service complet A–Z realizat manual.",
  icons: {
    icon: "/brand/favicon.svg",
  },
};
```
