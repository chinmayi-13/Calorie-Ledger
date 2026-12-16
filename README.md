# Calorie Ledger 🍽️

*What if tracking calories was as simple as describing what you ate?*

Calorie tracking sounds simple until you're trying to figure out how many calories are in two garitelu of annam, a little pappu and some homemade coconut roti pachadi.

That got me thinking — could generative AI make everyday food tracking more intuitive, especially for Indian home-cooked meals?

One question led to another. Could it understand regional languages? Interpret food photographs? Estimate household portions? Could I turn all of this into a lightweight mobile experience without relying on paid infrastructure?

And that's how **Calorie Ledger** came together — a personal experiment at the intersection of AI, software development and everyday life.

## ✨ What It Can Do

- **Describe it.** Estimate calories using natural language, including Telugu-English food descriptions.
- **Snap it.** Analyse food photographs, with support for up to three images alongside a description.
- **Customise it.** Review and edit AI-generated estimates or log meals manually.
- **Personalise it.** Calculate BMI, BMR and TDEE to establish individual calorie goals.
- **Track it.** Visualise calorie consumption through 7-day and 30-day summaries.
- **Install it.** Use it as a Progressive Web App directly from a mobile home screen.
- **Keep it simple.** Automatic daily rollover, rolling 30-day history and local-first data storage.

## 🧩 A Little Beyond Calorie Counting

One of the more interesting aspects of this project was exploring how AI interprets everyday language.

Household measurements aren't always standardised. A *garite* isn't necessarily a fixed quantity, *koncham* means a little, and *roti pachadi* refers to traditional ground chutney rather than flatbread.

The estimation prompt incorporates this regional context while accounting for portion uncertainty, cooking methods and ingredients.

Rather than treating AI-generated numbers as absolute answers, the application allows users to review the assumptions and make adjustments before saving.

## 🛠️ Under the Hood

| Component | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Artificial Intelligence | Google Gemini API |
| Data Persistence | Browser localStorage |
| Mobile Experience | Progressive Web App |
| Hosting | Render |
| Testing | Node.js Test Runner |

### Architecture

```text
         Text + Food Images
                 │
                 ▼
          React Frontend
                 │
                 ▼
          Express Backend
                 │
                 ▼
          Google Gemini API
                 │
                 ▼
        Editable Food Breakdown
                 │
                 ▼
           Local Storage
```

The application uses a lightweight architecture, keeping personal records on the device while handling AI requests through a protected backend.

## 🔍 Things I Explored Along the Way

- Multimodal generative AI and contextual prompt engineering.
- Regional language understanding and ambiguous portion estimation.
- Secure API integration and environment variable management.
- Browser-based data persistence and automated data lifecycle management.
- Progressive Web Apps and offline functionality.
- Full-stack application hosting within free-tier constraints.

## 🚀 Try It Locally

### Prerequisites

- Node.js 24
- npm
- A Gemini API key for AI-powered features

```bash
git clone https://github.com/chinmayi-13/Calorie-Ledger.git
cd Calorie-Ledger
npm install
cp .env.example .env
```

Configure the environment variables:

```env
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=your_supported_model
PORT=3001
ACCESS_CODE=
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173`.

Manual tracking works without an API key.

### Testing and Production Build

```bash
npm test
npm run build
npm start
```

## 🌱 Keeping It Simple

Calorie Ledger intentionally avoids external databases, account registration and unnecessary infrastructure.

Personal profiles and calorie records remain on the device, historical daily totals are automatically removed after 30 days, and food photographs are not permanently stored by the application. Images and descriptions are sent to Gemini only when an AI estimate is requested.

AI estimates are approximate and editable, while profile calculations serve as general informational estimates rather than medical advice. Data remains device-specific, and AI availability depends on provider limits.

## 💭 Beyond the Project

What started as a small everyday inconvenience became an opportunity to explore how emerging technologies can solve surprisingly ordinary problems.

For me, that's part of what makes building things interesting — noticing something, questioning how it could work differently, experimenting with an idea and eventually turning it into something useful.

*Sometimes, the most interesting projects begin with a simple "what if?"*
