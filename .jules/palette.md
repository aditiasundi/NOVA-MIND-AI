# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-13 - Accessible names override text children in selectors
**Learning:** When using ARIA labels (`aria-label`) to enhance navigation and accessibility, the browser computes the accessible name of the element from the label, completely overriding its visual text children. This has a direct impact on end-to-end testing frameworks (like Playwright) which rely on accessible roles and names for locating elements.
**Action:** When selecting elements by accessible name in tests, use the exact string defined in `aria-label` instead of the inner text.
