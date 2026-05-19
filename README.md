# Edmond Tech Services — Website

A professional 4-page website for Edmond Tech Services, Kano's exclusive SWAD Digital Solutions partner.

## 🚀 Quick Start (Standalone)

Open `index.html` directly in any browser — no installation needed. The standalone HTML file includes everything (React via CDN, Tailwind via CDN, logo embedded as base64).

## ⚡ Vite + React + Tailwind Setup

For the full development environment:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
edmond-tech/
├── index.html          ← Standalone website (works immediately, open in browser)
├── src/
│   ├── assets/
│   │   └── logo.png    ← Background-removed logo (PNG with transparency)
│   ├── components/     ← React components (for Vite build)
│   └── pages/          ← Page components (Home, About, Solutions, Contact)
├── public/
│   └── logo.png
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design System

- **Primary**: Navy `#0B1F3A` — `#1E4D84`
- **Accent**: Gold `#C9A84C` — `#EDD07A`
- **Background**: Steel `#F4F7FB`
- **Fonts**: Sora (headings), DM Sans (body)

## ✅ Before Going Live — Replace All Placeholders

Search for `[PHONENUMBER]` and replace with the company's WhatsApp number (digits only, no +):
- Example: `https://wa.me/2348012345678`

Replace all other `[brackets]`:
- `[Director Name]` — CEO name
- `[Full Office Address, Kano State, Nigeria]`
- `[Phone Number]`
- `[Email Address]`
- `[Year]` in footer copyright

## 🗺️ Google Maps

On the Contact page, replace the map placeholder with:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%" height="400" style="border:0;" allowfullscreen loading="lazy">
</iframe>
```

## 📱 Pages

1. **Home** — Hero, Value Proposition, About Snippet, Solutions Overview, Why Edmond Tech, CTA
2. **About** — Story, Mission & Vision, Kano State, Partnership, Leadership
3. **Solutions** — HotelGo (flagship with mock dashboard), Other Solutions, How It Works
4. **Contact** — WhatsApp CTA, Contact Details, Map, Contact Form

## 💚 WhatsApp Integration

All CTAs link to `https://wa.me/[PHONENUMBER]` — a floating WhatsApp button appears on all pages.
