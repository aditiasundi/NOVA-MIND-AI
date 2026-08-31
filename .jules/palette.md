# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-12 - Interactive Dashboard Mode Cards with URL Param Synchronization
**Learning:** Presenting feature or mode cards on a dashboard without interactivity creates UX friction when users attempt to click them. Converting static card components into semantic `<Link>` elements with explicit keyboard focus rings (`focus-visible:ring-2`) and `aria-label` attributes, paired with URL query parameter initialization in target pages (`?mode=...`), seamlessly bridges discovery to active workspace configuration for all users.
**Action:** Always make feature/mode cards on dashboards interactive link elements with explicit focus-visible rings and query parameter synchronization.
