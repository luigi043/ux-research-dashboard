# UX Research Dashboard

A demo dashboard for organizing usability sessions, annotations, heatmap data, and research insights.

## Demo Goal

Build a local-first dashboard where a researcher can review sessions, see click heatmaps, inspect annotations, and read a mocked insight summary.

## First Version

The first working demo should include:

- Project overview dashboard.
- Session list with participant labels and metadata.
- Session detail panel with annotations.
- Heatmap preview from sample click data.
- Mock AI insight summary.
- Basic responsive dashboard layout.

## Planned Stack

- Next.js
- TypeScript
- Tailwind CSS
- Mock local data first
- Supabase later
- OpenAI insight summaries later

## Project Rule

Build this slowly in small commits. Each commit should represent one clear step.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Current Demo Features

- Project overview with sessions, completion rate, and top pain point.
- Session list with participant metadata.
- Active session detail panel.
- Responsive heatmap preview from sample click data.
- Annotation timeline.
- Mock AI insight summary with pain points and positive moments.

## Architecture

```text
app/
  layout.tsx              Root metadata and layout
  page.tsx                Dashboard screen
components/
  Heatmap.tsx             Responsive heatmap demo component
lib/
  research-data.ts        Mock project, sessions, annotations, clicks, insights
```

## Later Integrations

- Replace mock data with Supabase tables.
- Add Supabase Storage for recordings.
- Add real transcript summaries with an AI API.
- Add PDF export for insight decks.
