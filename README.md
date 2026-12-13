# Vedanti Lambkane – Portfolio Website

React + Vite + Tailwind CSS + Framer Motion + Lucide icons. No backend, no login for visitors.

## 1. Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

Requires Node.js 18 or newer.

## 2. Edit your content

| What | Where |
|---|---|
| All text (projects, skills, experience, education…) | `src/data/content.js` |
| LinkedIn / GitHub links | `profile.linkedin` and `profile.github` in `src/data/content.js` (empty = shown as "coming soon") |
| Resume PDF | replace `public/assets/Vedanti_Lambkane_Resume.pdf` (keep the same file name) |
| Profile photo | replace `public/assets/profile.jpg` (same file name) |
| Certificates | `public/assets/` holds `nptel-vlsi-certificate.pdf`, `internship-certificate-web.jpg` and `pcems-certificate.jpg` (paths are set in `content.js`) |
| Project results / your contribution | `results` and `contributions` fields of each project in `content.js` |

## 3. Deploy to Vercel (gets you a public URL)

### A. Put the project on GitHub
1. Create a free account at github.com and click **New repository** (name it `vedanti-lambkane`, keep it Public or Private).
2. Upload this project's files (without `node_modules` or `dist`). Easiest: on the empty repo page click **uploading an existing file** and drag the files in. Or with git:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vedanti-lambkane.git
   git push -u origin main
   ```

### B. Connect to Vercel
1. Go to vercel.com and choose **Sign Up → Continue with GitHub**.
2. Click **Add New… → Project** and import the `vedanti-lambkane` repository.
3. Vercel detects Vite automatically (settings come from `vercel.json`). Leave everything as is and click **Deploy**.
4. After about a minute you get a public link like `https://vedanti-lambkane.vercel.app`.

### C. Choose your URL
- In Vercel: **Project → Settings → Domains → Add**, type `vedanti-lambkane.vercel.app`. If it is taken, Vercel says so; try `vedanti-lambkane-portfolio.vercel.app` or `vedantilambkane.vercel.app`.
- Also set the project's **Deployment Protection** to off for production if visitors are asked to log in (Settings → Deployment Protection → Vercel Authentication → Disabled). Newer accounts sometimes have this on by default.

Every time you push to GitHub, Vercel redeploys automatically.

## 4. Before sharing widely
- Your resume PDF currently contains your phone number, date of birth and home addresses. Because it is downloadable from a public site, consider uploading a version with those removed.
- Fill in the project "My contribution" lines and add real photos, diagrams and waveforms. The site shows clearly marked placeholders until then.
