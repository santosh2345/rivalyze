# Rivalyze

YouTube Competitor Intelligence Platform. Paste any YouTube channel URL and instantly analyze their video performance, engagement metrics, and content strategy.

## Features

- **Channel Analysis** — Enter any YouTube channel URL, handle, or ID
- **Performance Metrics** — Views, likes, comments, engagement rates across all videos
- **Interactive Charts** — Visualize performance trends over time with switchable metrics
- **Smart Sorting & Filtering** — Sort by views, likes, engagement, date; filter by time range
- **Trend Detection** — Automatic viral/above-average/below-average badges on videos
- **Top Performer Highlight** — Featured section for the best-performing video
- **CSV Export** — Download filtered video data for reporting
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Data Source:** YouTube Data API v3

## Setup

1. Clone the repository:
```bash
git clone <repo-url>
cd rivalyze
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` and add your YouTube API key:
```
YOUTUBE_API_KEY=your_api_key_here
```

To get a YouTube Data API v3 key:
- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Create a project and enable the YouTube Data API v3
- Create an API key under Credentials

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy

Deploy to Vercel:

```bash
npm i -g vercel
vercel
```

Set the `YOUTUBE_API_KEY` environment variable in your Vercel project settings.

## Project Structure

```
src/
├── app/
│   ├── api/analyze/route.ts    # YouTube data fetching endpoint
│   ├── globals.css             # Global styles and utilities
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Main application page
├── components/
│   ├── ChannelHeader.tsx       # Channel info display with stats
│   ├── ChannelInput.tsx        # URL input with example suggestions
│   ├── FilterBar.tsx           # Sort, filter, search, and export controls
│   ├── Header.tsx              # App navigation header
│   ├── MetricsOverview.tsx     # Key metrics summary cards
│   ├── PerformanceChart.tsx    # Interactive performance charts
│   ├── TopPerformer.tsx        # Featured top video section
│   ├── VideoCard.tsx           # Individual video card with metrics
│   └── VideoGrid.tsx           # Filterable video grid layout
└── lib/
    ├── format.ts               # Number/date formatting and CSV export
    ├── types.ts                # TypeScript type definitions
    └── youtube.ts              # YouTube API service layer
```
