# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-14 - Interactive bookmark copy state & empty state guidance
**Learning:** Combining immediate copy feedback (changing icon state to checkmark) on content cards with explicit ARIA labels and focus rings significantly improves accessibility for screen readers and keyboard navigation alike. Furthermore, replacing passive text in empty states with an actionable call-to-action button (e.g., "Go to Chat") transforms static dead-ends into intuitive user guidance flows.
**Action:** Always add accessible copy buttons with icon state changes and pair empty states with actionable navigation links.
