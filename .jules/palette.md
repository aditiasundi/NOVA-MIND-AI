# Palette's Journal - NovaMind AI

This journal contains critical UX and accessibility learnings from working with the NovaMind AI codebase.

## 2025-02-12 - Reusable accessible chat interface layout
**Learning:** Adding a character counter directly inside a text input's border (e.g., using absolute positioning in the bottom-right corner) provides elegant interactive feedback for student chats. However, text inputs without explicit `<label>` elements violate basic accessibility. By utilizing visually hidden `sr-only` utility labels paired with explicit `id` and `htmlFor` attributes, the UI remains perfectly uncluttered for visual users while maintaining absolute screen-reader friendliness.
**Action:** Always link textareas and inputs to `sr-only` labels for visual hygiene, and use focus-visible rings (`focus-visible:ring-2`) to support keyboard navigation.

## 2025-02-13 - Non-modal inline confirmation flow for destructive actions
**Learning:** Modal dialogs disrupt flow and cause context-switching fatigue. An elegant, space-efficient inline confirmation state (e.g. replacing the "Delete" action button with immediate "Confirm" and "Cancel" inline choices) provides superb friction for critical destructive actions like deleting user chats without cluttering visual hierarchy. Pairing this with a 3-second auto-reset timeout ensures the button naturally returns to its initial state if the action is abandoned.
**Action:** Use inline confirming states and short auto-reset timers for small items like list-view deletion elements instead of large modal dialogs to maximize flow.
