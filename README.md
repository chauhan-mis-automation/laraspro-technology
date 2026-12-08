# Laraspro Technology — React Website

React + Vite + Framer Motion par bana animated, responsive website.

## Kaise chalayein

```bash
npm install
npm run dev      # http://localhost:5173 par khulega
```

## Live (production) build

```bash
npm run build    # dist/ folder banega
```

`dist/` folder ka saara content apne hosting (cPanel / Hostinger / Netlify / Vercel) par upload kar dein.

## Content kaise badlein

- Saara text, solutions, industries, phone number, images: `src/data.js`
- Colors: `src/styles.css` ke upar `:root` mein (main colour #50589C)
- Apna original logo: `public/logo.png` daalein aur `src/components/Logo.jsx` mein `<img>` use karein (file mein instructions hain)

## Folder structure

```
src/
  App.jsx            — saare sections yahan jude hain
  data.js            — saara content
  styles.css         — saari styling
  components/        — har section ka alag component
```
