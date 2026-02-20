# IdeaForge 🚀

IdeaForge is a premium AI-powered project generator that uses RAG (Retrieval-Augmented Generation) and community insights to help developers build unique, market-ready projects.

## 🚀 Key Features

- **AI Idea Generation:** Powered by Gemini, grounded in real community problems.
- **Dynamic Roadmaps:** Get a week-by-week breakdown for every project.
- **Tech Stack Focus:** Customize your stack (React, Node, Python, etc.).
- **Idea Vault:** Browse community-sourced and AI-generated ideas.
- **Business Model (Freemium):**
  - **Free:** 5 AI generations per week.
  - **Pro:** Unlimited generations + Premium blueprints.

## 🗄️ Database Schema (Firestore)

IdeaForge uses Firebase for scalable, real-time data persistence.

### Users Collection
`users/{uid}`
- `uid`: Unique identifier from Auth.
- `email`: User's authenticated email.
- `isPremium`: Boolean flag for account tier.
- `generation_count`: Number of ideas generated this week (resets every 7 days).
- `last_reset_date`: Timestamp of the last quota reset.
- `created_at`: Account creation timestamp.

### Ideas Collection
`ideas/{ideaId}`
- `uid`: Owner's user ID.
- `content`: Full JSON structure of the generated idea (Title, Stack, Vision).
- `created_at`: Generation timestamp.

## 🛠️ Tech Stack

- **Frontend:** React + Vite
- **Styling:** Vanilla CSS (Glassmorphism design)
- **Database/Auth:** Firebase (Firestore + Auth)
- **AI:** Google Gemini API (with local vault RAG fallback)

## 📦 Getting Started

1. Clone the repository.
2. Install dependencies: `npm install`.
3. Set up your `.env` file with Firebase and AI keys.
4. Run locally: `npm run dev`.
