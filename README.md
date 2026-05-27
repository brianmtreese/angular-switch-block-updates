# Angular `@switch` Block Updates Demo

This demo shows how modern Angular `@switch` blocks can be made safer and cleaner using `@default never` and grouped `@case` blocks.

The app includes a small support ticket UI where each ticket has a typed status. The template uses `@switch` blocks to render a badge and message for each status.

## What This Demo Shows

- Defining ticket statuses with a TypeScript union type
- Rendering status-specific UI with Angular `@switch`
- Using `@default never` to catch missing cases
- Seeing Angular report an error when a new status is not handled
- Combining multiple `@case` blocks that render the same UI

## Running the App

```bash
npm install
npm start