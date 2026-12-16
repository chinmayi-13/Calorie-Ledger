# Calorie Ledger

An AI-powered personal calorie tracker designed to simplify everyday food logging, particularly for Indian home-cooked meals. Built as a Progressive Web App (PWA), Calorie Ledger supports intelligent calorie estimation through natural language descriptions and food photographs.

## Features

- **AI-powered calorie estimation** using Google Gemini.
- **Telugu-English food recognition** for regional dishes and household portion measurements.
- **Multimodal input** supporting text, camera capture and up to three food images.
- **Manual food logging** with editable calorie estimates.
- **Personalised calorie targets** based on BMI, BMR, TDEE and activity levels.
- **Calorie analytics** with 7-day and 30-day summaries.
- **Automatic data management** with daily rollover and 30-day historical data retention.
- **Progressive Web App** installable on mobile devices.
- **Privacy-focused storage** without account registration or an external database.
- **Protected API endpoints** using a private access code.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Data Storage | Browser localStorage |
| Mobile Support | Progressive Web App |
| Deployment | Render |
| Version Control | Git, GitHub |

## System Architecture

```
User (Mobile / Desktop)
          |
    React + Vite
          |
    Express Backend
          |
    Google Gemini API
```

Profile information, meal entries and historical calorie totals are stored locally on the user's device. The backend handles AI estimation requests and protects API credentials.

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Google Gemini API key (optional for manual tracking)

### Installation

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

Open `http://localhost:5173` in your browser.

## Production Deployment

```bash
npm ci --include=dev
npm run build
npm start
```

For deployment on a Node.js-compatible hosting platform, configure `HOST=0.0.0.0`, the Gemini credentials and a strong private `ACCESS_CODE`. Use the port assigned by the hosting provider.

Never commit the `.env` file or expose API credentials.

The application is deployed on Render using HTTPS.

## Mobile Installation

1. Open the deployed application in Safari on an iPhone.
2. Tap Share and select Add to Home Screen.
3. Open the installed web app.
4. Configure your profile and private access code.

Manual tracking can work offline once the application shell has been cached. AI estimation requires an internet connection.

## Privacy and Data Management

- Personal profile information and calorie records remain on the user's device.
- Historical daily calorie totals are retained for a rolling 30-day period.
- Individual meal details are discarded during daily rollover.
- Food photographs are not permanently stored by the application.
- Food descriptions and images are sent to Gemini only when AI estimation is requested.
- API credentials remain on the backend.
- No external database or account registration is required.

## Testing

```bash
npm test
npm run build
```

Unit tests cover calorie ledger operations, profile calculations and input validation.

## Limitations

- AI-generated calorie estimates are approximate and should be reviewed before saving.
- BMI, BMR and TDEE calculations are estimates, not medical advice.
- Local data does not automatically synchronise across devices.
- Clearing application storage may erase saved records.
- The application implements an in-memory limit of 10 AI requests per day, which resets on server restart.
- AI availability and hosting performance depend on provider limits.

## Author

Developed by Naga Chinmayi Lanka.

[GitHub Profile](https://github.com/chinmayi-13)