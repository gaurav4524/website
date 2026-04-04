## Testing

- **Testing Framework**: No explicit testing framework (Jest, Vitest) currently established.
- **Static Analysis**: TypeScript strictly configured through `tsc` ensuring compilation safety before build (`npm run build`).
- **Proposed Future Stack**: Given the UI-intensive nature of the project, consider incorporating Playwright/Cypress for E2E visual regression, and Vitest for future component-level unit tests.
