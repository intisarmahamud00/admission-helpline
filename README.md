# Admission Helpline (`admissionhelpline.vercel.app`)

Bangladeshi University Admission Circular Portal, Student Data Saver (with 300×300 Photo & 300×80 Signature Auto-Resizer + Google Drive Sync), Transparency Hub, Donation System, and hidden Admin Console (`?site=admin`).

## Project Structure

- `index.html` — Complete HTML5 + Tailwind CSS + Vanilla JavaScript application (`#FAF9F6` off-white theme)
- `vercel.json` — Clean routing, security headers, and static asset pass-through for Vercel
- `sitemap.xml` & `robots.txt` — Search engine crawling & indexing configuration
- `favicon.svg` — Lightweight SVG academic badge icon
- `google-apps-script.gs` — Google Apps Script Web App webhook for saving student JSON, 300×300 photo, and 300×80 signature directly into Google Drive

## Local Preview

```bash
npx serve .
# or using Node:
node -e "const http=require('http'),fs=require('fs'),p=require('path');http.createServer((q,s)=>{let u=q.url.split('?')[0];let f=path.join('.',u==='/'?'index.html':u);if(!fs.existsSync(f))f='./index.html';const ext=path.extname(f);const m={'.html':'text/html','.xml':'application/xml','.txt':'text/plain','.svg':'image/svg+xml','.gs':'text/plain'}[ext]||'application/octet-stream';s.writeHead(200,{'Content-Type':m});fs.createReadStream(f).pipe(s)}).listen(3000,()=>console.log('http://localhost:3000'))"
```

- Public Site: `http://localhost:3000/`
- Hidden Admin Panel: `http://localhost:3000/?site=admin` (Default PIN: `1234`)

## Deploy to Vercel

```bash
npx vercel --prod
```
