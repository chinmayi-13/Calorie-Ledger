# Calorie Ledger 🍽️

*An everyday problem, a little curiosity, and a lot of experimenting with AI.*

I've always found it interesting how technology can simplify the most ordinary things. So, I wondered — could AI understand what I eat, estimate calories from a photograph, and make food tracking a little less tedious?

What started as a small experiment turned into **Calorie Ledger**, an AI-powered, full-stack food journal that lives right on my phone.

## ✨ What It Does

- **Multimodal AI** — Estimates calories from text, photographs, or both.
- **Regional understanding** — Recognises Telugu-English descriptions, Indian cuisine and household portion measurements.
- **Personalised goals** — Calculates BMI, BMR, TDEE and daily calorie targets.
- **Interactive food logging** — Review, edit and customise AI-generated estimates.
- **Visual analytics** — Tracks calorie intake across 7-day and 30-day periods.
- **Mobile-ready PWA** — Installable directly from the browser.
- **Local-first storage** — Automatic 30-day data cleanup without an external database.

## ⚙️ Under the Hood

| Component | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express |
| AI | Google Gemini API |
| Storage | localStorage |
| Hosting | Render |
| Mobile | Progressive Web App |

## 🔍 The Interesting Part

Beyond building a calorie tracker, this project gave me an opportunity to explore multimodal AI, contextual prompt engineering, regional language interpretation, API security and mobile-first development.

I also wanted to see how much could be built without paid infrastructure, unnecessary dependencies or a traditional database.

The result? A lightweight application that turns AI-generated estimates into editable, actionable information while keeping personal records on the device.

## 🚀 Run Locally

```bash
git clone https://github.com/chinmayi-13/Calorie-Ledger.git
cd Calorie-Ledger
npm install
cp .env.example .env
npm run dev
```

Configure your Gemini API key and model in `.env` to enable AI features. Manual tracking works without an API key.

## 🧪 Testing

```bash
npm test
npm run build
```

AI estimates are approximate, personal records are device-specific, and API credentials remain on the backend.

---

Not every project needs to solve a groundbreaking problem. Sometimes, it's simply about asking **"What if?"** and enjoying the process of finding out.
