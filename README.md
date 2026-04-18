# LiveFlow

A beautiful, real-time GitHub follower counter built with Next.js and deployed on Vercel.

## Features

- Real-time GitHub follower count tracking
- Beautiful gradient UI with glassmorphism effects
- Live update mode (refreshes every 30 seconds)
- Shows avatar, name, bio, followers, following, and repos
- Responsive design

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment file:
   ```bash
   cp .env.local.example .env.local
   ```
4. Add your GitHub Personal Access Token to `.env.local`:
   - Create a token at https://github.com/settings/tokens
   - No scopes needed for public data
   - Add it to `.env.local`: `GITHUB_PAT=your_token_here`

5. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Add the `GITHUB_PAT` environment variable in Vercel dashboard
4. Deploy!

## Environment Variables

- `GITHUB_PAT` - Your GitHub Personal Access Token (required)

## License

MIT
