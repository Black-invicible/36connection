# 36 Connection Integrated Services – Website

Static multi-page site (HTML/CSS/JS). Each division has its own page; no long scrolling pages.

## Files
- index.html – home with five division tiles
- real-estate.html, marketing.html, sand-dredging.html, agriculture.html, cleaning.html – division pages
- contact.html – enquiry form saved to Supabase
- css/style.css – navy and gold styling
- js/config.js – Supabase URL and anon key (fill in)
- js/main.js – form logic and active menu link
- supabase/schema.sql – creates the enquiries table

## 1. Supabase
1. Create a project named 36connection.
2. SQL Editor > paste supabase/schema.sql > Run.
3. Project Settings > API: copy Project URL and the anon public key into js/config.js.

## 2. GitHub
git init && git add . && git commit -m "Initial 36 Connection website"
git branch -M main
git remote add origin https://github.com/<your-username>/36connection.git
git push -u origin main

## 3. Cloudflare Pages (free)
Workers & Pages > Create > Pages > Connect to Git > select the repo.
Framework preset: None. Build command: empty. Output directory: /
Deploy. You get 36connection.pages.dev.

## 4. Custom domain
Add 36connection.blackorganization.org as a custom domain on the Pages project.
If blackorganization.org DNS is on Cloudflare this is automatic; otherwise add a CNAME record 36connection pointing to 36connection.pages.dev.
