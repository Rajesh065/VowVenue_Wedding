# VowVenue — Wedding & Event Management Platform

VowVenue is a responsive event-planning workspace for weddings, receptions, birthdays, engagements and other celebrations.

## Technology
- React 18 + TypeScript
- Vite 6
- Recharts for dashboard analytics
- Lucide React icons
- CSS responsive layout
- Browser localStorage for demo persistence

## Run locally
1. Install Node.js 20 or later.
2. Extract this ZIP.
3. Open the extracted `VowVenue` folder in VS Code.
4. Open Terminal in that folder.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Included working areas
- Overview dashboard with event selector, budget snapshot, planning chart and task checklist
- Create and switch between events
- Guest list with search, RSVP filters, add and delete actions
- Vendor directory with category filters and booking toggles
- Budget planner with expense creation and payment status toggles
- Planning checklist with completion tracking
- Invitation editor with copy-to-clipboard and demo send status
- Workspace settings and profile preferences
- Responsive sidebar navigation and mobile menu
- Toast notifications for user actions

## Demo data and persistence
The app starts with sample event data. Changes are saved in the current browser using localStorage. Use the same browser to see your saved changes after restarting the dev server.

## Important production note
This ZIP is a complete front-end demonstration/prototype. It does not include a production authentication service, cloud database, real email/SMS delivery, payment processing, or live vendor booking integrations. Invitation sending is deliberately simulated and clearly labelled. For a public production deployment, connect a secure backend, database, authentication provider, email/SMS service, and payment gateway.

## Source size
This is a maintainable starter codebase, not an artificially padded 500,000-line repository. Meaningful enterprise-scale code should be added as real modules and tested features rather than duplicated filler.
