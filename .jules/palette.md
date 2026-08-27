# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-18 - Accessible Skip Link & Dynamic Navigation ARIA
**Learning:** Providing a skip-to-main-content link (`<a href="#main-content">`) with `sr-only focus:not-sr-only` classes allows keyboard users to bypass repetitive header links. Combining `useLocation()` from `react-router-dom` with `aria-current="page"` ensures screen readers announce the active navigation landmark while giving visual keyboard users distinct focus rings (`focus-visible:ring-2`).
**Action:** Pair main layout headers with accessible skip links and `aria-current="page"` on route navigation links across all layout components.
