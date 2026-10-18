# Dimarketo project conventions

- Use React functional components, JavaScript/JSX, Vite, and Tailwind CSS v4. Do not introduce TypeScript or an application framework without a concrete need.
- Keep page content in `src/data` when it is reused. Service routes and cards come from `services.js`; portfolio concepts come from `projects.js`.
- Keep reusable UI in `src/components/ui`, page sections in `src/components/sections`, and navigation/footer in `src/components/layout`.
- Colors and fonts live in `src/styles/theme.css`. Use those tokens rather than scattering new brand colors.
- Motion uses `motion/react` and must respect reduced-motion preferences. Avoid scroll listeners and unnecessary continuously animated effects.
- Use semantic HTML, visible keyboard focus, meaningful link labels, and associated form labels/errors. Preserve mobile focus trapping and Escape behavior.
- Never invent clients, reviews, results, contact details, or business credentials. Clearly label sample portfolio work.
- Contact delivery must stay explicitly pending until an endpoint is configured. Client validation does not replace server validation.
- All `VITE_` variables are public. Keep credentials, local environment files, build output, and test output out of Git.
- Run `npm run lint`, `npm run build`, and relevant Playwright tests after meaningful changes. Format with Prettier.
- Ask for explicit approval before creating a remote repository, the first push, production deployment, or DNS changes. Never force-push.
- Keep documentation accurate and architecture understandable. Add comments only where the logic needs explanation.
