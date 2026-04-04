## Architecture

- **Pattern**: Static site architecture powered by a modern Vite build pipeline.
- **Layers**: 
  - **UI Layer**: Semantic HTML5 `index.html` featuring standard modern sections (Hero, Features, Footers).
  - **Styling Layer**: Vanilla CSS decoupled structurally (`variables.css`, `base.css`, `layout.css`, `components.css`).
  - **Logic Layer**: Minimal TypeScript orchestration in `src/main.ts`.
- **Data Flow**: Pure static asset serving currently. Later transitions to backend expected.
- **Entry Points**:
  - `index.html`
  - `src/main.ts`
