# Roblox Delta Executor Website with CPA Content Locker

An ultra-modern, high-converting gaming landing page and web application for **Roblox Delta Executor** (the premier Roblox Lua script executor for Android, iOS, and Windows PC), equipped with integrated **CPA Content Locker** technology.

## 🚀 Active CPA Offer Integration

The website is pre-configured with your CPA Content Locker URL:
- **Active Offer URL**: `https://epctrk.com/1910292`

### Where the CPA Locker is Triggered:
1. **Download Buttons**:
   - `Delta APK (Android)` CTA button
   - `Delta PC (Windows)` CTA button
   - `Header Download` & `Footer Download` links
2. **Delta Keyless Generator Tool**:
   - When a user enters their Hardware ID (HWID) or Roblox Username and clicks "Generate Free Keyless License", the interactive terminal simulates server authentication and automatically pops up the Human Verification Modal.
3. **Script Hub Execution**:
   - When users click "Run" on top Roblox scripts (Blox Fruits, Pet Sim 99, Blade Ball, Sol's RNG, Da Hood, Infinite Yield), it triggers the CPA verification popup.

---

## 📁 Project Structure

```
cpa marketi/
├── index.html       # Main HTML landing page with Tailwind CSS & FontAwesome
├── styles.css       # Custom glassmorphism, neon glows, scrollbars & animations
├── script.js        # Particles canvas, Script Hub search, Keygen, Ticker & CPA Locker controller
└── README.md        # Documentation and deployment guide
```

---

## 🛠️ How to Customize

### 1. Update CPA Locker Link
If you ever want to change your CPA offer link or use a different CPA network (e.g. CPAGrip, OGAds, CPA Build, Monetizer), open `script.js` and edit line 6:
```javascript
const CPA_OFFER_URL = "https://epctrk.com/1910292";
```
And update the `href` attribute in `index.html`:
```html
<a id="cpaOfferLink" href="https://epctrk.com/1910292" target="_blank" ...>
```

### 2. Embed Native CPAGrip / OGAds JavaScript Lockers (Optional)
If your CPA network provides a direct JavaScript snippet (e.g., `<script src="https://www.cpadrop.com/..."></script>`), you can paste that script into the `<head>` of `index.html` and trigger the native function `call_locker()` inside `openCPALocker()` in `script.js`.

### 3. Add Custom Scripts to the Script Hub
To add new Roblox scripts to the Script Hub library, edit the `scriptGrid` container in `index.html` following the existing card pattern:
```html
<div class="script-card glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between" data-category="bloxfruits">
    ...
</div>
```

---

## 🌐 How to Deploy

### Option 1: Deploy to GitHub Pages (Free)
1. Push this folder to a GitHub repository.
2. Go to **Settings** -> **Pages**.
3. Select the `main` branch and root `/` directory.
4. Click **Save**. Your website will be live at `https://yourusername.github.io/repository-name/`.

### Option 2: Deploy to Vercel or Netlify (Free & Fastest)
1. Drag and drop the project folder onto [Netlify Drop](https://app.netlify.com/drop) or import into [Vercel](https://vercel.com).
2. It will deploy instantly with HTTPS enabled!

---

## ⚡ Key Features Included

- **100% UNC & Level 8 Executor Copywriting**: Authentic details matching real Delta Executor capabilities.
- **Dark Glassmorphism Theme**: Cyberpunk purple (`#8b5cf6`) and cyan (`#06b6d4`) neon glows with particle canvas overlay.
- **Interactive Script Hub**: Live search and category filters for Blox Fruits, Pet Sim 99, Blade Ball, Sol's RNG, and Da Hood.
- **Interactive Key Generator**: Simulated terminal output with progress bar and automatic CPA locker trigger.
- **Live User Download Ticker**: Simulates realistic real-time user activity to boost conversion rates.
- **Mobile Responsive**: Fully optimized for mobile screens (iOS & Android) and Desktop PC viewports.
