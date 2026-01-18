# ML-Master 2.0: HCC Visualizer

Interactive cognitive caching simulator that demonstrates how Hierarchical Cognitive Caching (HCC) mitigates context saturation across L1/L2/L3 memory buckets.

## Getting Started

Run the development server:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

## Production Deployment

Build the app:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

For static export workflows, update Next.js config accordingly before deploying.

## Project Notes

- Main UI lives in src/app/page.tsx
- Reusable components are in src/components
- Tailwind styling and theme tokens are in src/app/globals.css
