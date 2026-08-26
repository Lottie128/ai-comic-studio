# AI Comic Studio

An AI-powered comic generator built on Next.js, Cloudflare D1, and Vercel.

## Tech Stack
- **Framework**: Next.js (App Router, React, TypeScript)
- **Deployment**: Vercel
- **Database / Storage**: Cloudflare D1 (SQLite) - Used for both relational data and image blobs
- **AI**: Cloudflare LLMs (e.g., Antigravity/Gemini Pro via API)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd ai-comic-studio
   npm install
   ```

2. **Set up Environment Variables**
   Copy `.env.example` to `.env.local` and populate the fields.
   ```bash
   cp .env.example .env.local
   ```

3. **Database Migration**
   Initialize your D1 database with the provided schema.
   ```bash
   # Use wrangler to execute scripts/schema.sql on your local or remote D1
   npx wrangler d1 execute ai-comic-db --file=./scripts/schema.sql --local
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment (Vercel)
This project is configured to be deployed easily on Vercel.

1. Create a new project on Vercel.
2. Connect this GitHub repository.
3. In the Vercel project settings, add the Environment Variables specified in `.env.example`.
4. Add your Cloudflare D1 Database integration (using Cloudflare Integration on Vercel or environment API tokens).
5. Deploy! Every push to `main` will automatically trigger a new deployment.
