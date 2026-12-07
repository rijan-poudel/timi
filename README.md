# Timi

A browser-based chat interface for experimenting with multiple language model providers through one consistent UI.

Built with Next.js 14, React 18, TypeScript, Tailwind CSS and Zustand.

## What it demonstrates

- Provider adapters with separate request formatting and response parsing.
- Chat sessions, browser-local history, model selection and JSON conversation export.
- Markdown, code and mathematical notation rendering.
- A static-export architecture that can be hosted without a dedicated application server.

## Run locally

Use Node.js 22 and npm.

```sh
git clone https://github.com/rijan-poudel/timi.git
cd timi
npm ci
npm run dev
```

Open http://localhost:3000, then open Settings and choose a provider. The interface can be explored without an API key. Live requests require valid credentials and a supported model.

## Important limitations

This is a learning project, not a production credential manager. Provider requests currently run in the browser, and settings (including entered API keys) are persisted in browser storage. Do not enter production or shared credentials. Use a disposable key for local testing, revoke it afterwards and clear site data. Conversation content is sent to the configured provider.

The provider called `openrouter` in the code currently targets **UnoRouter**, a different endpoint. Do not enter an OpenRouter credential there. Provider availability, browser CORS behavior, model IDs and live responses have not been comprehensively validated. Responses are currently returned as complete messages, not token-by-token streams.

The existing environment template is not the runtime credential configuration: the chat interface reads credentials entered in Settings. No server-side authentication or database persistence is implemented by the static export.

## Architecture

| Layer | Location | Responsibility |
| --- | --- | --- |
| Chat UI | `src/components/chat/` | Compose, display, configure and export conversations |
| State | `src/store/` | Chat sessions and provider preferences |
| Provider adapters | `src/lib/api.ts` | Format requests, call providers and parse responses |
| Types | `src/types/chat.ts` | Shared request, response and settings contracts |
| Application | `src/app/` | Next.js entry point and styling |

## Verify changes

```sh
npm run lint
npm run type-check
npm run build
```

The production build writes static files to `out/`. GitHub Actions runs lint, type checks and a build in CI. The primary Pages workflow builds and deploys the static export; a separate manual workflow checks the export without publishing it.

[CI history](https://github.com/rijan-poudel/timi/actions) · [Report an issue](https://github.com/rijan-poudel/timi/issues)

## Next engineering steps

- Move credential handling to a safer architecture before production use.
- Validate provider endpoints and model availability independently.
- Add deterministic adapter tests with mocked HTTP responses.
- Improve error handling for unsupported models and network failures.

## License

[MIT](LICENSE).
