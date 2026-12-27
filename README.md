# 2027 Desk Calendar Storefront

A fast, gallery-focused single-page e-commerce storefront for Deepak Kumar's **2027 Desk Calendar — A Year Through the Wild**, built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**.

- **No backend, no database, no login, no payment gateway fees**
- **All 13 calendar pages** (Cover + Jan–Dec 2027) converted to lightweight **WebP** for instant loading on mobile networks
- **Manual UPI checkout** with your static QR code, one-click UPI ID copy, and mobile `upi://pay` deep link (customers attach their payment screenshot directly in WhatsApp)
- **WhatsApp Order Confirmation** with generated Order ID (`CAL-2027-XXXX`) and clean pre-filled order message

---

## Quick Customization (Takes Seconds)

Open [`src/App.jsx`](./src/App.jsx) and edit the **`CONFIG` object at the very top of the file**:

- **`whatsappNumber`** → Set to `'7295988694'` (update anytime without `+91`).
- **`upiId` & `upiPayeeName`** → Already pre-filled from your uploaded slice QR (`7295988694@slc`, `Deepak Kumar`).
- **`shippingFee`** → Currently `40` (₹40 flat courier). Set to `0` for Free Shipping.
- **`variants`** → Currently **2027 Desk Calendar** (`₹280`, marked **Most Popular**).
- **`email` & `instagramUrl`** → Pre-filled from your calendar cover (`deepakanand215@gmail.com`, `@_thedipakkr_`).

### Replacing Images
All images live inside `public/images/`:
- **UPI QR Code:** Replace `public/images/upi-qr-slice.jpg`
- **Calendar Pages (Full Res):** `public/images/calendar/page-01.webp` (Cover) through `page-13.webp` (December)
- **Gallery Thumbnails:** `public/images/thumbs/page-01.webp` through `page-13.webp`
- **Hero Backdrop:** `public/images/hero-bg.webp`

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Free Deployment (Vercel or Netlify)

### Deploy on Vercel
1. Push this project folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Framework preset is auto-detected as **Vite** (`npm run build`, output folder `dist`).
4. Click **Deploy** — immutable caching headers in `vercel.json` are applied automatically!

### Deploy on Netlify
1. Push this project folder to GitHub (or run `npm run build` locally).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site**:
   - **GitHub:** Import repo (Build command: `npm run build`, Publish directory: `dist`).
   - **Drag & Drop:** Drag the generated `dist/` folder straight onto Netlify Drop (`public/_headers` enables long-term caching automatically).
