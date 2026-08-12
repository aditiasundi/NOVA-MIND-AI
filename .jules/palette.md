# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-08-12 - Cohesive navigation wrappers and unified access controls
**Learning:** Standardizing key navigation links under a single dynamic `<Layout>` wrapper drastically improves visual hygiene across all user views. By evaluating local token states reactively (via router location patterns), the header is kept synchronized between public states and student states, enhancing consistency. Integrating unified focus-visible styling `focus-visible:ring-2` alongside explicit `aria-label` labels ensures high-contrast focus rings and robust screen-reader support on all active pages.
**Action:** Wrap any new student views in `<Layout>` and use reactive routing patterns for header synchronization rather than hardcoded component links.
