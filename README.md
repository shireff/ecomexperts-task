# Wyze Bundle Builder

A React implementation of the provided multi-step security system bundle builder design.

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- Vite


## Setup

```bash
npm install
npm run build
npm run dev
```

## Decisions

- All product data, pricing, and initial state are driven from `src/data/products.json` — no product details are hardcoded in components.
- State is managed with a single custom hook using React hooks only, without an external state library.
- Each color variant tracks its own quantity independently, matching the required behavior.
- Components are split between `src/components/` for reusable UI and `src/features/` for builder and review panel code.
- Styling is centralized through reusable design tokens and shared UI components.

## Trade-offs

- Gilroy is a commercial font and was not available. The system font stack is used instead.
- Products are loaded from a local JSON file rather than an API, as a backend was listed as optional in the requirements.
- The checkout flow is a confirmation modal placeholder. A real implementation would require a payment integration outside this scope.
- Unit tests were not included as they were not part of the assignment requirements.

## Notes

All assignment requirements have been implemented.