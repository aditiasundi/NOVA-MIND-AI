# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-12 - Session-Aware Adaptive Header Layout
**Learning:** Multi-page applications that have disjointed student pages often lose cohesive navigation if sub-pages do not implement a common layout component. By wrapping all student views in a single adaptive `<Layout>` component that queries state (e.g., JWT presence), we establish seamless navigation. Implementing this with `focus-visible:ring-2` focus rings and highly descriptive `aria-label` attributes ensures keyboard users and screen-readers can transition between dashboard, chat, and settings tabs with ease.
**Action:** Always implement a unified responsive layout wrapper across all nested pages, with clear ARIA descriptions for each link destination, to provide context and accessible page jumps.
